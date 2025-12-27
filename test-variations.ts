// Test various ways to set tab title in Warp

console.log('Testing different escape sequence variations...\n');

// Method 1: Basic OSC sequence (from Warp docs)
console.log('1. Testing basic OSC sequence...');
process.stdout.write(`\x1b]0;Test Title 1\x07`);
console.log('   Sent: \\x1b]0;Test Title 1\\x07\n');

// Wait a bit between tests
setTimeout(() => {
  // Method 2: Using BEL character
  console.log('2. Testing with explicit BEL...');
  process.stdout.write('\x1b]0;Test Title 2\x07');
  console.log('   Sent: \\x1b]0;Test Title 2\\x07\n');
  
  setTimeout(() => {
    // Method 3: Using ST (String Terminator) instead of BEL
    console.log('3. Testing with ST terminator...');
    process.stdout.write('\x1b]0;Test Title 3\x1b\\');
    console.log('   Sent: \\x1b]0;Test Title 3\\x1b\\\\\n');
    
    setTimeout(() => {
      // Method 4: Just window title (OSC 2)
      console.log('4. Testing OSC 2 (window title only)...');
      process.stdout.write('\x1b]2;Test Title 4\x07');
      console.log('   Sent: \\x1b]2;Test Title 4\\x07\n');
      
      console.log('Done! Check if any of these changed the tab title.');
    }, 500);
  }, 500);
}, 500);
