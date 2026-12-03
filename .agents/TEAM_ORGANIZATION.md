# JuraTempest Team Organization

## Team Structure

```
Product Owner
    │
Tech Lead (ChatGPT)
    │
├── Merge Manager (skill) ← NEW
│   └── Responsável por revisão final e merge de PRs
│
├── Developer (OpenBot)
│   └── Desenvolvimento e suporte técnico
│
├── QA Lead (skill)
│   └── Revisão independente de qualidade
│
├── Game Designer (skill)
│   └── Mecânicas RPG, level design, HUD
│
├── Narrative Designer (skill)
│   └── História, personagens, diálogos, missões
│
└── Researcher (skill)
    └── Pesquisa Tensura, cânon, direitos autorais
```

## Merge Manager — Details

**Skill ID:** `merge-manager`  
**Folder:** `.agents/skills/merge-manager/SKILL.md`

### Primary Responsibilities
1. **PR Reading** — Read PR description, diff, commits, comments
2. **QA Verification** — Locate QA independent report, verify SHA match
3. **Requirements Check** — CI, lint, typecheck, tests, build, security, docs
4. **Decision Making** — Approve or reject for merge
5. **Execution** — Perform merge and monitor post-merge CI

### Decision Flow
```
PR Ready
  ↓
Read PR (diff, commits, comments)
  ↓
Find QA Report
  ↓
Verify QA SHA = PR HEAD SHA
  ↓
Check Requirements Met?
  ↓ Yes
Check Blocked Comments?
  ↓ No
APPROVE → Merge → Post-merge CI → Report
  ↓ No
REJECT → Report Issues → Wait for Correction → Re-review
```

### Merge Strategy
- **Method:** Squash and merge
- **Branch Protection:** main requires PR approval

### What Merge Manager CANNOT Do
- ✗ Approve own QA work
- ✗ Merge with CI failing
- ✗ Ignore blocked comments
- ✗ Accept informal comments as approval
- ✗ Merge with outdated QA SHA

## Communication Protocol

### PR Ready for Merge
1. QA Lead provides independent review report
2. Developer completes implementation
3. Create PR with description and checklist
4. Merge Manager reads PR independently
5. Merge Manager verifies QA SHA match
6. Merge Manager checks CI status
7. Merge Manager decides: Approve or Request Changes
8. Merge Manager executes merge
9. Merge Manager monitors post-merge CI
10. Merge Manager reports result to Tech Lead

### Issues Found During Review
1. Merge Manager documents issue with evidence
2. Merge Manager assigns to responsible team member
3. Merge Manager sets up tracking for resolution
4. After correction, request new QA review if major changes
5. Merge Manager re-evaluates PR

## Current PRs

| PR | Status | Assigned To |
|----|--------|-------------|
| #20 | Waiting QA | QA Lead (vihisantos) |
| #23 | Pending | Merge Manager |

## First Mission - PR #23

The Merge Manager's first task is to evaluate PR #23 (Merge Manager skill implementation).

### Evaluation Criteria
- Skill documentation complete
- CI passing
- README updated
- Team structure updated
- Ready for merge