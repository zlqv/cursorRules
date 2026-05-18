# Symlink each .mdc rule into ~/.cursor/rules for use across all projects.
$ErrorActionPreference = "Stop"

$Repo = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Src = Join-Path $Repo ".cursor\rules"
$Dest = Join-Path $env:USERPROFILE ".cursor\rules"

New-Item -ItemType Directory -Force -Path $Dest | Out-Null

Get-ChildItem -Path $Src -Filter "*.mdc" | ForEach-Object {
  $target = Join-Path $Dest $_.Name
  if (Test-Path $target) { Remove-Item -Force $target }
  New-Item -ItemType SymbolicLink -Path $target -Target $_.FullName | Out-Null
  Write-Host "linked $($_.Name) -> $($_.FullName)"
}

Write-Host "Done. Rules are available in Cursor (user rules: $Dest)."
