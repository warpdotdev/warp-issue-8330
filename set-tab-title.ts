// Test file to reproduce Warp issue #8330
// This should set the tab title to "a tab name" but doesn't work in Warp

process.stdout.write(`\x1b]0;a tab name\x07`);

console.log('Tab title should now be set to "a tab name"');
console.log('Check if the Warp tab name changed.');
