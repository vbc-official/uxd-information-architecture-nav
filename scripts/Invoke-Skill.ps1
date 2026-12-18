<#
.SYNOPSIS
PowerShell runner for standalone skill repository uxd-information-architecture-nav.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/uxd-information-architecture-nav'
)

$ErrorActionPreference = 'Stop'
$SkillId = '281'
$SkillSlug = 'uxd-information-architecture-nav'
$RepoUrl = 'https://github.com/vbc-official/uxd-information-architecture-nav.git'

$RequiredInputs = @(
    @{ Field = 'Content / Feature Inventory'; Detail = 'Complete list of pages, workflows, settings, and tools in the product.' },
    @{ Field = 'User Personas & Top Tasks'; Detail = 'Primary user roles and their top 5-10 frequent tasks.' },
    @{ Field = 'Current Pain Points'; Detail = 'Analytics drop-offs, support tickets, or search logs showing where users get lost.' },
    @{ Field = 'Navigation Constraints'; Detail = 'Platform pattern (left sidebar, top bar, mobile bottom tabs) and role-based visibility rules.' }
)
$Checklist = @(
    'Complete content/feature inventory with frequency and role tags.',
    'Card-sort similarity matrix and rationale for chosen top-level category labels.',
    'Validated sitemap and navigation tree diagram with mobile collapse rules.',
    'Tree-test report showing >= 80% task findability across core user journeys.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Clear Information Architecture, Card Sorting, and Navigation Trees'
            Category = 'UI/UX & Design Systems'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
