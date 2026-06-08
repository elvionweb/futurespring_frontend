const fs = require('fs');
const path = 'c:/Users/USER/Desktop/futurespring/frontend/src/dashboards/student/ReportCardView.jsx';
let code = fs.readFileSync(path, 'utf8');

// Fixing the Hydration error: spaces between <td> resulting from comments
// We will simply remove the specific comments that are between <td> tags
code = code.replace(/<\/td>\s*\{\/\*\s*Sign\s*\*\/\}\s*\{\/\*\s*Psychomotor\s*Matrix\s*Fill\s*\*\/\}\s*<td/g, '</td><td');
code = code.replace(/<\/td>\s*\{\/\*\s*Sign\s*\*\/\}\s*/g, '</td>');
code = code.replace(/\{\/\*\s*Psychomotor\s*Matrix\s*Fill\s*\*\/\}\s*<td/g, '<td');
code = code.replace(/\{\/\* Empty mapping row aligning psychomotor columns 1-5 \*\/\}\s*/g, '');

// Process CSS colors into inline styles securely
code = code.replace(/className="(.*?)"/g, (match, classes) => {
  let styleStr = '';
  if (classes.includes('bg-white')) styleStr += "backgroundColor: '#ffffff', ";
  if (classes.includes('text-black')) styleStr += "color: '#000000', ";
  if (classes.includes('border-gray-300')) styleStr += "borderColor: '#d1d5db', ";
  if (classes.includes('text-gray-700')) styleStr += "color: '#374151', ";
  if (classes.includes('bg-gray-100')) styleStr += "backgroundColor: '#f3f4f6', ";
  if (classes.includes('border-gray-400')) styleStr += "borderColor: '#9ca3af', ";
  if (classes.includes('border-gray-800')) styleStr += "borderColor: '#1f2937', ";
  if (classes.includes('border-black')) styleStr += "borderColor: '#000000', ";
  if (classes.includes('text-[#000088]')) styleStr += "color: '#000088', ";
  if (classes.includes('bg-gray-50')) styleStr += "backgroundColor: '#f9fafb', ";
  if (classes.includes('text-blue-900')) styleStr += "color: '#1e3a8a', ";

  if (styleStr) {
    return `className="${classes}" style={{${styleStr.slice(0, -2)}}}`;
  }
  return match;
});

// Since the file already had SOME style props,
// doing the regex above will result in `className="..." style={{...}} style={{...}}` which is illegal in JSX.
// We need to merge them!
code = code.replace(/style=\{\{(.*?)\}\}\s*style=\{\{(.*?)\}\}/g, 'style={{$1, $2}}');

fs.writeFileSync(path, code);
console.log('Patch complete.');
