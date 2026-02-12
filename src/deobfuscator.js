/**
 * Luau Deobfuscator
 * This module contains functions to deobfuscate common obfuscation patterns in Luau code
 */

/**
 * Deobfuscates string concatenation patterns
 * Example: "he".."llo" -> "hello"
 */
function deobfuscateStringConcat(code) {
  // Match string concatenation patterns like "str1".."str2"
  const regex = /"([^"\\]*(\\.[^"\\]*)*)"\s*\.\.\s*"([^"\\]*(\\.[^"\\]*)*)"/g;

  let result = code;
  let prevResult;

  // Keep replacing until no more changes
  do {
    prevResult = result;
    result = result.replace(regex, (match, str1, _, str2) => {
      return `"${str1}${str2}"`;
    });
  } while (result !== prevResult);

  return result;
}

/**
 * Deobfuscates escaped character sequences
 * Example: "\104\101\108\108\111" -> "hello"
 */
function deobfuscateEscapedChars(code) {
  const regex = /"((?:\\[0-9]{1,3})+)"/g;

  return code.replace(regex, (match, escapeSeq) => {
    const chars = escapeSeq.match(/\\([0-9]{1,3})/g);
    if (!chars) return match;

    const decoded = chars.map(char => {
      const code = parseInt(char.substring(1), 10);
      return String.fromCharCode(code);
    }).join('');

    return `"${decoded}"`;
  });
}

/**
 * Deobfuscates hex character sequences
 * Example: "\x48\x65\x6c\x6c\x6f" -> "Hello"
 */
function deobfuscateHexChars(code) {
  const regex = /"((?:\\x[0-9a-fA-F]{2})+)"/g;

  return code.replace(regex, (match, escapeSeq) => {
    const chars = escapeSeq.match(/\\x([0-9a-fA-F]{2})/g);
    if (!chars) return match;

    const decoded = chars.map(char => {
      const code = parseInt(char.substring(2), 16);
      return String.fromCharCode(code);
    }).join('');

    return `"${decoded}"`;
  });
}

/**
 * Simplifies unnecessary parentheses
 * Example: ((((variable)))) -> variable
 */
function removeExcessParentheses(code) {
  // Remove double parentheses around simple identifiers
  const regex = /\(\(([a-zA-Z_][a-zA-Z0-9_]*)\)\)/g;

  let result = code;
  let prevResult;

  do {
    prevResult = result;
    result = result.replace(regex, '($1)');
  } while (result !== prevResult);

  return result;
}

/**
 * Deobfuscates array/table access patterns
 * Example: _G["print"] -> _G.print (when safe to do so)
 */
function deobfuscateTableAccess(code) {
  // Match patterns like tableName["key"] where key is a valid identifier
  const regex = /([a-zA-Z_][a-zA-Z0-9_]*)\["([a-zA-Z_][a-zA-Z0-9_]*)"\]/g;

  return code.replace(regex, (match, table, key) => {
    // Only replace if key is a valid Lua identifier
    if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(key)) {
      return `${table}.${key}`;
    }
    return match;
  });
}

/**
 * Decodes Base64 encoded strings (common in obfuscated code)
 */
function deobfuscateBase64Comments(code) {
  // Add comments to explain what Base64 strings might decode to
  // This is a placeholder - actual Base64 decoding could be added
  return code;
}

/**
 * Beautifies the code by fixing indentation and spacing
 */
function beautifyCode(code) {
  let result = code;

  // Add newlines after certain keywords for better readability
  result = result.replace(/;\s*/g, ';\n');
  result = result.replace(/\bdo\b\s*/g, 'do\n  ');
  result = result.replace(/\bend\b/g, '\nend');
  result = result.replace(/\bthen\b\s*/g, 'then\n  ');

  // Clean up multiple consecutive newlines
  result = result.replace(/\n\s*\n\s*\n/g, '\n\n');

  return result.trim();
}

/**
 * Deobfuscates char() function calls
 * Example: string.char(72, 101, 108, 108, 111) -> "Hello"
 */
function deobfuscateCharFunction(code) {
  const regex = /string\.char\s*\(([0-9,\s]+)\)/g;

  return code.replace(regex, (match, nums) => {
    const charCodes = nums.split(',').map(n => parseInt(n.trim(), 10));
    const decoded = charCodes.map(code => String.fromCharCode(code)).join('');
    return `"${decoded}"`;
  });
}

/**
 * Main deobfuscation function that applies all deobfuscation techniques
 */
export function deobfuscate(code) {
  console.log('Applying deobfuscation transformations...');

  let result = code;

  console.log('- Deobfuscating escaped characters');
  result = deobfuscateEscapedChars(result);

  console.log('- Deobfuscating hex characters');
  result = deobfuscateHexChars(result);

  console.log('- Deobfuscating char() function calls');
  result = deobfuscateCharFunction(result);

  console.log('- Deobfuscating string concatenations');
  result = deobfuscateStringConcat(result);

  console.log('- Removing excess parentheses');
  result = removeExcessParentheses(result);

  console.log('- Deobfuscating table access patterns');
  result = deobfuscateTableAccess(result);

  console.log('- Beautifying code');
  result = beautifyCode(result);

  console.log('Deobfuscation complete!');

  return result;
}
