## 1. Recall Auto-Submit Implementation

- [x] 1.1 Replace default rank/suit selections with empty pending selections
- [x] 1.2 Add rank click handling that selects non-Joker ranks without submitting
- [x] 1.3 Add suit click handling that auto-submits the pending rank and selected suit
- [x] 1.4 Add Joker click handling that submits Joker immediately
- [x] 1.5 Remove the Submit Card button while keeping Undo available
- [x] 1.6 Clear pending selections after every submitted answer
- [x] 1.7 Disable rank, suit, and Joker controls when all cards are submitted
- [x] 1.8 Display recall ranks in 2-10, J, Q, K, A order before Joker

## 2. Verification

- [x] 2.1 Run lint/build checks
- [x] 2.2 Verify rank alone does not submit, rank plus suit submits, and Joker submits in one click
- [x] 2.3 Verify Undo and Results behavior still work after auto-submitted answers
- [x] 2.4 Verify recall controls do not overlap on mobile width
