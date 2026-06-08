import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { examService } from '../../services/examService';
import api from '../../utils/axiosConfig';
import Loader from '../../components/Loader';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

const PSYCHOMOTOR_FIELDS = [
  'Punctuality', 'Attendance at Class', 'Reliability', 'Neatness', 
  'Politeness', 'Honesty', 'Relationship with Staff', 'Self Control', 
  'Co-operation', 'Sense of Responsibility', 'Attentiveness', 
  'Initiative', 'Ability to Organise', 'Perseverance'
];

const ReportCardView = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [exams, setExams] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTerm, setSelectedTerm] = useState('First Term');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentRes = (await studentService.getAllStudents(1, 10000)).students;
        const me = studentRes.find(s => s.userId?._id === user._id || s.userId === user._id);
        
        if (me) {
          setProfile(me);
          const [allExams, allReports] = await Promise.all([
            examService.getStudentResults(me._id).catch(() => []),
            api.get(`/term-reports/student/${me._id}`).then(res => res.data).catch(() => [])
          ]);
          
          const filteredExams = allExams.filter(e => e.term === selectedTerm);
          setExams(filteredExams);
          
          const targetReport = allReports.find(r => r.term === selectedTerm);
          setReport(targetReport || null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, selectedTerm]);

  const handleDownload = () => {
    const element = document.getElementById('report-card-pdf');
    if (!element) return;
    
    // Explicitly grab absolute scroll height to bypass any CSS overflow clippings
    const targetWidth = element.scrollWidth;
    const targetHeight = Math.max(element.scrollHeight, element.offsetHeight);
    
    toPng(element, { 
       cacheBust: true, 
       pixelRatio: 2, 
       backgroundColor: '#ffffff',
       width: targetWidth,
       height: targetHeight,
       style: { margin: '0' }
    })
      .then((dataUrl) => {
        const pdfWidth = 210;
        const pdfHeight = (targetHeight * pdfWidth) / targetWidth;
        
        // Initialize jsPDF with exact dynamic dimensions to prevent vertical cropping
        const pdf = new jsPDF({ 
          unit: 'mm',
          format: [pdfWidth, pdfHeight],
          orientation: 'portrait' 
        });
        
        pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Continuous_Assessment_${profile?.userId?.name?.replace(/\s+/g, '_') || 'Student'}.pdf`);
      })
      .catch((err) => {
        console.error("PDF generation failed:", err);
        alert("Failed to generate PDF. Please try again.");
      });
  };

  // Helper metric calculations
  const totalScore = exams.reduce((acc, ex) => acc + (Math.round(Number(ex.score)) || 0), 0);
  const outOf = exams.length * 100;
  const average = exams.length > 0 ? (totalScore / exams.length).toFixed(1) : 0;
  
  let finalResult = 'PASS';
  if (average >= 70) finalResult = 'MERIT';
  else if (average < 40) finalResult = 'FAIL';

  if (loading) return <Loader />;

  if (!profile) return <p>Student profile linked failed. Cannot generate report.</p>;

  // Convert psychomotor string keys reliably from model structure
  const getPsychoVal = (label) => {
    if (!report) return 3; // Default visual fallback if forms aren't mapped
    const map = {
      'Punctuality': report.punctuality,
      'Attendance at Class': report.attendance,
      'Reliability': report.reliability,
      'Neatness': report.neatness,
      'Politeness': report.politeness,
      'Honesty': report.honesty,
      'Relationship with Staff': report.relationship,
      'Self Control': report.selfControl,
      'Co-operation': report.cooperation,
      'Sense of Responsibility': report.responsibility,
      'Attentiveness': report.attentiveness,
      'Initiative': report.initiative,
      'Ability to Organise': report.organise,
      'Perseverance': report.perseverance
    };
    return map[label] || 3;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-gray-50 p-4 border border-gray-200 rounded-md shadow-sm" style={{backgroundColor: '#f9fafb'}}>
        <select 
          value={selectedTerm}
          onChange={(e) => setSelectedTerm(e.target.value)}
          className="rounded-md border-gray-300 font-bold focus:ring-blue-500 shadow-sm" style={{borderColor: '#d1d5db'}}
        >
          <option value="First Term">First Term</option>
          <option value="Second Term">Second Term</option>
          <option value="Third Term">Third Term</option>
        </select>
        <button 
          onClick={handleDownload}
          className="bg-indigo-700 text-white px-5 py-2 rounded-md font-bold hover:bg-indigo-800 transition"
        >
          Download PDF
        </button>
      </div>

      {/* Printable Area - Forced white BG regardless of dark mode extensions */}
      <div className="overflow-x-auto">
        <div id="report-card-pdf" className="bg-white text-black p-8 min-w-[800px] border border-gray-300" style={{backgroundColor: '#ffffff', color: '#000000', borderColor: '#d1d5db',  width: '800px', margin: '0 auto', fontFamily: 'Times New Roman, serif' }}>
          
          {/* Header */}
          <div className="text-center mb-6 border-b-2 border-gray-800 pb-2" style={{borderColor: '#1f2937'}}>
            <h1 className="text-3xl font-black uppercase tracking-wider mb-1" style={{ fontFamily: 'Arial, sans-serif'}}>FUTURESPRING ACADEMY</h1>
            <p className="text-sm font-bold uppercase mb-1">PRE-NURSERY, NURSERY, PRIMARY & SECONDARY</p>
            <p className="text-xs text-gray-700 italic" style={{color: '#374151'}}>Central Business District, Education Lane, Lagos State.</p>
            <h2 className="text-md font-bold uppercase mt-3 bg-gray-100 py-1 border border-gray-400" style={{backgroundColor: '#f3f4f6', borderColor: '#9ca3af'}}>
              {profile?.class?.includes('Primary') ? 'PRIMARY SCHOOL' : profile?.class?.includes('J.S.S') ? 'JUNIOR SECONDARY SCHOOL' : 'SENIOR SECONDARY SCHOOL'} CONTINUOUS ASSESSMENT
            </h2>
          </div>

          {/* Student Info Top Box */}
          <div className="flex justify-between items-center mb-4 text-xs font-bold px-2 whitespace-nowrap">
            <p>NAME: <span className="border-b border-black font-normal mr-4 inline-block w-[180px] text-center" style={{borderColor: '#000000'}}>{(user.name || '').toUpperCase()}</span></p>
            <p>SEX: <span className="border-b border-black font-normal mr-4 pr-4 pl-1" style={{borderColor: '#000000'}}>{(profile.gender || '').toUpperCase()}</span></p>
            <p>CLASS: <span className="border-b border-black font-normal mr-4 pr-4 pl-1" style={{borderColor: '#000000'}}>{(profile.class || '').toUpperCase()}</span></p>
          </div>
          <div className="flex justify-between items-center mb-6 text-xs font-bold px-2">
             <p>TERM: <span className="border-b border-black font-normal mr-4 inline-block w-[120px] text-center" style={{borderColor: '#000000'}}>{(selectedTerm || '').toUpperCase()}</span></p>
             <p>NO IN CLASS: <span className="border-b border-black font-normal mr-4 px-8" style={{borderColor: '#000000'}}>__</span></p>
          </div>

          {/* Core Table Layout */}
          <table className="w-full border-collapse border border-gray-800 text-[10px] text-center leading-snug" style={{borderColor: '#1f2937'}}>
            <thead>
              <tr className="bg-gray-100" style={{backgroundColor: '#f3f4f6'}}>
                <th rowSpan="2" className="border border-gray-800 text-left px-2 py-3" style={{borderColor: '#1f2937'}}>MARKS OBTAINABLE<br/>SUBJECTS</th>
                <th className="border border-gray-800 px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Project 10%</th>
                <th className="border border-gray-800 px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>1st Test 15%</th>
                <th className="border border-gray-800 px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>2nd Test 15%</th>
                <th className="border border-gray-800 px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Exam 60%</th>
                <th className="border border-gray-800 font-bold px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Total 100%</th>
                <th className="border border-gray-800 px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Grade</th>
                <th className="border border-gray-800 px-2 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Teacher's Remark</th>
                <th className="border border-gray-800 px-1 py-1" style={{borderColor: '#1f2937',  writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Sign</th>
                
                {/* Psychomotor Layout embedded seamlessly via rowspan limits on right bounding */}
                <th colSpan="6" className="border border-gray-800 px-2 py-1 border-b-0 text-left bg-white text-xs font-bold leading-[14px]" style={{backgroundColor: '#ffffff', borderColor: '#1f2937'}}>
                  Psychomotor
                </th>
              </tr>
              <tr className="bg-gray-50" style={{backgroundColor: '#f9fafb'}}>
                 <th className="border border-gray-800 px-1 w-4" style={{borderColor: '#1f2937'}}>1</th>
                 <th className="border border-gray-800 px-1 w-4" style={{borderColor: '#1f2937'}}>2</th>
                 <th className="border border-gray-800 px-1 w-4" style={{borderColor: '#1f2937'}}>3</th>
                 <th className="border border-gray-800 px-1 w-4" style={{borderColor: '#1f2937'}}>4</th>
                 <th className="border border-gray-800 px-1 w-4" style={{borderColor: '#1f2937'}}>5</th>
              </tr>
            </thead>
            <tbody>
              {/* Force mapping of empty rows to maintain strict vertical table height regardless of subject count (min 14 exactly as Tender Kiddies schema) */}
              {[...Array(14)].map((_, i) => {
                const ex = exams[i];
                const psychoLabel = PSYCHOMOTOR_FIELDS[i];
                const psychoVal = getPsychoVal(psychoLabel);

                return (
                  <tr key={i} className="h-6">
                    <td className="border border-gray-800 text-left px-2 font-bold uppercase" style={{borderColor: '#1f2937'}}>{ex ? ex.subject : ''}</td>
                    <td className="border border-gray-800" style={{borderColor: '#1f2937'}}>{ex && ex.project !== undefined ? ex.project.toString().padStart(2, '0') : ''}</td>
                    <td className="border border-gray-800" style={{borderColor: '#1f2937'}}>{ex && ex.firstTest !== undefined ? ex.firstTest.toString().padStart(2, '0') : ''}</td>
                    <td className="border border-gray-800" style={{borderColor: '#1f2937'}}>{ex && ex.secondTest !== undefined ? ex.secondTest.toString().padStart(2, '0') : ''}</td>
                    <td className="border border-gray-800" style={{borderColor: '#1f2937'}}>{ex && ex.examScore !== undefined ? ex.examScore.toString().padStart(2, '0') : ''}</td>
                    <td className="border border-gray-800 font-bold" style={{borderColor: '#1f2937'}}>{ex ? Math.round(Number(ex.score)) : ''}</td>
                    <td className="border border-gray-800 font-bold" style={{borderColor: '#1f2937'}}>{ex ? ex.grade : ''}</td>
                    <td className="border border-gray-800 text-[#000088] uppercase italic tracking-[0.05em] text-[8px] whitespace-nowrap overflow-hidden max-w-[80px]" style={{borderColor: '#1f2937', color: '#000088'}}>
                      {ex?.teacherRemark || ''}
                    </td>
                    <td className="border border-gray-800" style={{borderColor: '#1f2937'}}></td><td className="border border-gray-800 text-left px-2 whitespace-nowrap" style={{borderColor: '#1f2937'}}>{psychoLabel}</td>
                    <td className="border border-gray-800 w-4" style={{borderColor: '#1f2937'}}>{psychoVal === 1 ? '✔' : ''}</td>
                    <td className="border border-gray-800 w-4" style={{borderColor: '#1f2937'}}>{psychoVal === 2 ? '✔' : ''}</td>
                    <td className="border border-gray-800 w-4" style={{borderColor: '#1f2937'}}>{psychoVal === 3 ? '✔' : ''}</td>
                    <td className="border border-gray-800 w-4" style={{borderColor: '#1f2937'}}>{psychoVal === 4 ? '✔' : ''}</td>
                    <td className="border border-gray-800 w-4" style={{borderColor: '#1f2937'}}>{psychoVal === 5 ? '✔' : ''}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Results Summary Box Setup */}
          <div className="flex flex-wrap items-center text-xs mt-3 px-1 uppercase font-bold gap-x-[75px] gap-y-2 mb-2 pb-1 border-b-[1px] border-black border-dashed" style={{borderColor: '#000000'}}>
            <span>TOTAL MARKS: <span className="border-b border-black font-normal inline-block w-[60px] text-center mr-2" style={{borderColor: '#000000'}}>{totalScore}</span></span>
            <span>OUT OF: <span className="border-b border-black font-normal inline-block w-[60px] text-center mr-2" style={{borderColor: '#000000'}}>{outOf}</span></span>
            <span>AVERAGE %: <span className="border-b border-black font-normal inline-block w-[50px] text-center mr-1" style={{borderColor: '#000000'}}>{average}</span></span>
          </div>

          <div className="flex items-center text-xs px-1 uppercase font-bold gap-x-[70px] mb-3">
             <span>RESULT: <span className="border-b border-black font-normal text-[#000088] inline-block w-[90px] text-center ml-1" style={{borderColor: '#000000', color: '#000088'}}>{finalResult}</span></span>
             <span>PASS/FAIL: <span className="border-b border-black font-normal inline-block w-[80px] text-center items-center" style={{borderColor: '#000000'}}>{average > 40 ? 'PASSED' : 'FAILED'}</span></span>
             <span>POSITION: <span className="border-b border-black font-normal inline-block w-[60px] text-center" style={{borderColor: '#000000'}}>_____</span></span>
          </div>

          <div className="grid grid-cols-2 text-[10px] gap-6 px-1 mt-6 border-t border-gray-800 pt-3" style={{borderColor: '#1f2937'}}>
             {/* Key Info */}
             <div className="border border-gray-800 p-2 leading-[1.3] bg-gray-50 flex flex-col justify-start max-w-[150px]" style={{borderColor: '#1f2937', backgroundColor: '#f9fafb'}}>
                <strong className="block mb-1 underline">KEYS:</strong>
                <div>80 - 100 <span className="mr-1 inline-block">A+</span>- EXCELLENT</div>
                <div>70 - 79 <span className="px-1 inline-block">A</span>- VERY GOOD</div>
                <div>60 - 69 <span className="px-1 inline-block">B</span>- CREDIT</div>
                <div>50 - 59 <span className="px-1 inline-block">C</span>- MERIT</div>
                <div>40 - 49 <span className="px-1 inline-block">D</span>- PASS</div>
                <div>00 - 39 <span className="px-1 inline-block">E</span>- FAIL</div>
             </div>
             
             {/* Text Reports Container */}
             <div className="space-y-4 -ml-[50px]">
                <div className="flex text-xs font-bold whitespace-nowrap">
                   <span>FORM MASTER'S REPORT:</span> 
                   <div className="w-[300px] border-b-[1px] border-black ml-2 font-handwriting text-blue-900 border-dashed text-sm font-normal" style={{borderColor: '#000000', color: '#1e3a8a'}}>
                      {report?.formMasterReport || 'Good Result.'}
                   </div>
                </div>
                <div className="flex text-xs font-bold pt-2 whitespace-nowrap">
                   <span>FORM MASTER'S SIGNATURE:</span> 
                   <span className="w-[180px] border-b border-black ml-2 inline-block" style={{borderColor: '#000000'}}></span>
                </div>
             </div>
          </div>

          {/* Footer Metrics */}
          <div className="mt-8 space-y-4 text-xs font-bold">
             <div className="flex whitespace-nowrap items-end">
                <span>PRINCIPAL'S REPORT:</span>
                <span className="flex-1 w-[380px] border-b border-black border-dashed ml-3 text-[#000088] font-handwriting text-sm font-normal pb-[2px]" style={{borderColor: '#000000', color: '#000088'}}>{report?.principalReport || 'Maintain this trajectory.'}</span>
             </div>
             <div className="flex items-center justify-between">
                <span>OUTSTANDING FEES: <span className="inline-block border-b border-black w-40" style={{borderColor: '#000000'}}></span></span>
                <span>NEXT TERM FEES: <span className="inline-block border-b border-black w-40 text-[#000088] font-normal pl-2 pb-[1px]" style={{borderColor: '#000000', color: '#000088'}}>₦{report?.nextTermFees || '_________'}</span></span>
             </div>
             <div className="flex items-center whitespace-nowrap">
                <span>NEXT TERM BEGINS:</span>
                <span className="w-[350px] border-b border-black ml-3 text-[#000088] font-normal pl-2 pb-[1px] font-handwriting" style={{borderColor: '#000000', color: '#000088'}}>{report?.nextTermBegins || '_________'}</span>
             </div>
             <div className="flex justify-between items-end mt-4">
               <div></div>
                <div className="text-center">
                   <p>PRINCIPAL'S SIGNATURE: <span className="inline-block border-b border-black w-40" style={{borderColor: '#000000'}}></span></p>
                   <p className="font-normal text-[9px] mt-1 italic mr-[20px]">NOTE: FEES ARE PAID DURING HOLIDAY</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCardView;
