param(
  [int]$Count = 4,
  [string]$Category = "all",
  [string]$Agent = "codex",
  [string]$Repo = "viettools-hub",
  [switch]$Execute
)

$backlogPath = Join-Path $PSScriptRoot "..\backlog.json"
if (-not (Test-Path $backlogPath)) {
  Write-Error "Khong tim thay backlog.json"
  exit 1
}

$items = Get-Content $backlogPath -Raw -Encoding UTF8 | ConvertFrom-Json
if ($Category -ne "all") {
  $items = $items | Where-Object { $_.category -eq $Category }
}

$selected = @()
foreach ($item in $items) {
  $toolDir = Join-Path $PSScriptRoot ("..\src\tools\{0}\{1}" -f $item.category, $item.slug)
  if (-not (Test-Path $toolDir)) {
    $selected += $item
  }
  if ($selected.Count -ge $Count) {
    break
  }
}

if ($selected.Count -eq 0) {
  Write-Host "Tat ca cong cu trong nhom nay da duoc tao!"
  exit 0
}

Write-Host ("Chuan bi khoi tao {0} worktree voi agent '{1}':" -f $selected.Count, $Agent)
foreach ($item in $selected) {
  $worktreeName = "tool-" + $item.slug
  $prompt = "Doc file AGENTS.md va tool mau trong src/tools/finance/currency-converter/. Neu worktree chua co node_modules thi chay 'cmd /c mklink /J node_modules C:\Users\Admin\viettools-hub\node_modules'. Tao cong cu '$($item.name)' tai src/tools/$($item.category)/$($item.slug)/ (meta.ts va Tool.tsx). Yeu cau: $($item.prompt) Chi sua file trong thu muc tool moi nay. Chay 'npm run gen:registry', 'npm run lint' va 'npm run build:worktree'. Sau do chay 'git checkout -- src/lib/registry.generated.ts' va commit thu muc tool moi."

  if ($Execute) {
    Write-Host "-> Dang tao worktree $worktreeName ..."
    & orca worktree create --repo "name:$Repo" --name $worktreeName --agent $Agent --prompt $prompt
  } else {
    Write-Host "[DRY-RUN] orca worktree create --repo name:$Repo --name $worktreeName --agent $Agent --prompt `"$prompt`""
  }
}

if (-not $Execute) {
  Write-Host "`nDay la che do xem truoc (Dry-Run). Them tham so -Execute de chay that:"
  Write-Host "  .\scripts\orca-batch.ps1 -Count 4 -Agent codex -Execute"
}
