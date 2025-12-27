# Warp Issue #8330 Reproduction

This repo reproduces the bug reported in [Warp Issue #8330](https://github.com/warpdotdev/Warp/issues/8330).

## Issue Summary

Setting tab titles from TypeScript scripts using ANSI escape sequences doesn't work in Warp, despite being documented in [Warp's official docs](https://docs.warp.dev/terminal/windows/tabs).

## Setup

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

## Reproduction Steps

### Basic Test

Run the basic reproduction case from the issue:

```bash
npx tsx set-tab-title.ts
```

**Expected**: The Warp tab title should change to "a tab name"  
**Actual**: The tab title does not change

### Comprehensive Test

Test multiple escape sequence variations:

```bash
npx tsx test-variations.ts
```

This tests:
1. Basic OSC 0 sequence with BEL terminator (from Warp docs)
2. Explicit BEL character
3. ST (String Terminator) instead of BEL
4. OSC 2 (window title only)

## Expected Behavior

According to [Warp's documentation](https://docs.warp.dev/terminal/windows/tabs), the following should set the tab title:

```typescript
process.stdout.write(`\x1b]0;${branchName}\x07`)
```

This uses the standard ANSI/VT100 escape sequence for setting terminal titles:
- `\x1b]0;` - OSC (Operating System Command) 0 (set icon name and window title)
- `title text` - The desired title
- `\x07` - BEL (bell) character to terminate the sequence

## Additional Notes

- This is confirmed to only happen in Warp, not other terminals
- User is on macOS 15.6.1 with Warp v0.2025.12.10.08.12.stable_03
- User is using zsh 5.9
