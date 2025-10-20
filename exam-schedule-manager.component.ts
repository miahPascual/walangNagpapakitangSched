
import { Component, OnInit } from '@angular/core';
import { ScheduleService } from '../../../services/schedule.service';
import { ExamService } from '../../../services/exam.service';
import { Exams } from '../../../models/exam.model';

interface Exam {
  code: string;
  version: number;
  subjectId: string;
  title: string;
  course: string;
  lec: number;
  oe: number;
  dept: string;
  day: string;
  time: string;
  room: string;
  instructor: string;
}

interface ExamCell {
  subjectCode: string;
  color: string;
}

interface ScheduleRow {
  section: string;
  schedule: (ExamCell | null)[];
}


@Component({
  selector: 'app-exam-schedule-manager',
  templateUrl: './exam-schedule-manager.component.html',
  styleUrls: ['./exam-schedule-manager.component.scss']
})



export class ExamScheduleManagerComponent implements OnInit {

  exams: Exam[] = [];
  generatedSchedule: any[] = [];
  rooms = Array.from({ length: 2 }, (_, i) => `Room ${i + 1}`);
  days = ['Day 1', 'Day 2', 'Day 3'];
  timeSlots: string[] = [
    '7:30-9:00',
    '9:00-10:30',
    '10:30-12:00',
    '12:00-1:30',
    '1:30-3:00',
    '3:00-4:30',
    '4:30-6:00',
    '6:00-7:30'
  ];

  constructor(private examService: ExamService) {}

  // ngOnInit(): void {
  //   this.loadExams();
  // }

  loadExams() {
    this.examService.getExams().subscribe({
      next: (data) => {
        this.exams = data;
      },
      error: (err) => console.error(err)
    });
  }


  importData() {
  this.exams = [
    {
      code: 'P35',
      version: 2018,
      subjectId: 'ICTE 1053',
      title: 'Auditing in a CIS Environment',
      course: 'BSAC - 3',
      lec: 3,
      oe: 10,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'AGGABAO, MARIE JOYCE ZINGAPAN'
    },
    {
      code: 'A79',
      version: 2018,
      subjectId: 'TAXN 1023',
      title: 'Business Taxation',
      course: 'BSAC - 2',
      lec: 3,
      oe: 41,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'AGGABAO, MARIE JOYCE ZINGAPAN'
    },
    {
      code: '021',
      version: 2018,
      subjectId: 'ACCT 1163',
      title: 'Operations Auditing',
      course: 'BSAC - 3',
      lec: 3,
      oe: 33,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'ANTONIO, JEREMY MANSIBANG'
    },
    {
      code: 'B12',
      version: 2018,
      subjectId: 'MATH 1023',
      title: 'Business Mathematics',
      course: 'BSBA - 1',
      lec: 3,
      oe: 20,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'DELA CRUZ, ANA MARIE'
    },
    {
      code: 'C23',
      version: 2018,
      subjectId: 'MGMT 2043',
      title: 'Principles of Management',
      course: 'BSBA - 2',
      lec: 3,
      oe: 22,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'RAMOS, JOHN MICHAEL'
    },
    {
      code: 'D34',
      version: 2018,
      subjectId: 'COMP 1013',
      title: 'Introduction to Computing',
      course: 'BSIT - 1',
      lec: 3,
      oe: 25,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'MENDOZA, KAREN GRACE'
    },
    {
      code: 'E45',
      version: 2018,
      subjectId: 'COMP 2023',
      title: 'Data Structures and Algorithms',
      course: 'BSIT - 2',
      lec: 3,
      oe: 19,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'FERNANDEZ, ALLAN'
    },
    {
      code: 'F56',
      version: 2018,
      subjectId: 'COMP 3053',
      title: 'Web Systems and Technologies',
      course: 'BSIT - 3',
      lec: 3,
      oe: 28,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'PASCUAL, JEREMIAH'
    },
    {
      code: 'G67',
      version: 2018,
      subjectId: 'STAT 1023',
      title: 'Applied Statistics',
      course: 'BSBA - 3',
      lec: 3,
      oe: 18,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'GARCIA, ANDREA'
    },
    {
      code: 'H78',
      version: 2018,
      subjectId: 'MARK 2023',
      title: 'Marketing Management',
      course: 'BSBA - 4',
      lec: 3,
      oe: 30,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'LOPEZ, KEVIN'
    },
    {
      code: 'I89',
      version: 2018,
      subjectId: 'COMP 4043',
      title: 'Software Engineering',
      course: 'BSIT - 4',
      lec: 3,
      oe: 15,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'MERCADO, JESSA'
    },
    {
      code: 'J90',
      version: 2018,
      subjectId: 'ECON 1013',
      title: 'Microeconomics',
      course: 'BSBA - 1',
      lec: 3,
      oe: 23,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'SANTOS, RAYMUND'
    },
    {
      code: 'K91',
      version: 2018,
      subjectId: 'COMP 2033',
      title: 'Database Management Systems',
      course: 'BSIT - 2',
      lec: 3,
      oe: 26,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'REYES, PAULINE'
    },
    {
      code: 'P35',
      version: 2018,
      subjectId: 'ICTE 1053',
      title: 'Auditing in a CIS Environment',
      course: 'BSAC - 3',
      lec: 3,
      oe: 10,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'AGGABAO, MARIE JOYCE ZINGAPAN'
    },
    {
      code: 'A79',
      version: 2018,
      subjectId: 'TAXN 1023',
      title: 'Business Taxation',
      course: 'BSAC - 2',
      lec: 3,
      oe: 41,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'AGGABAO, MARIE JOYCE ZINGAPAN'
    },
    {
      code: '021',
      version: 2018,
      subjectId: 'ACCT 1163',
      title: 'Operations Auditing',
      course: 'BSAC - 3',
      lec: 3,
      oe: 33,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'ANTONIO, JEREMY MANSIBANG'
    },
    {
      code: 'B12',
      version: 2018,
      subjectId: 'MATH 1023',
      title: 'Business Mathematics',
      course: 'BSBA - 1',
      lec: 3,
      oe: 20,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'DELA CRUZ, ANA MARIE'
    },
    {
      code: 'C23',
      version: 2018,
      subjectId: 'MGMT 2043',
      title: 'Principles of Management',
      course: 'BSBA - 2',
      lec: 3,
      oe: 22,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'RAMOS, JOHN MICHAEL'
    },
    {
      code: 'D34',
      version: 2018,
      subjectId: 'COMP 1013',
      title: 'Introduction to Computing',
      course: 'BSIT - 1',
      lec: 3,
      oe: 25,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'MENDOZA, KAREN GRACE'
    },
    {
      code: 'E45',
      version: 2018,
      subjectId: 'COMP 2023',
      title: 'Data Structures and Algorithms',
      course: 'BSIT - 2',
      lec: 3,
      oe: 19,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'FERNANDEZ, ALLAN'
    },
    {
      code: 'F56',
      version: 2018,
      subjectId: 'COMP 3053',
      title: 'Web Systems and Technologies',
      course: 'BSIT - 3',
      lec: 3,
      oe: 28,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'PASCUAL, JEREMIAH'
    },
    {
      code: 'G67',
      version: 2018,
      subjectId: 'STAT 1023',
      title: 'Applied Statistics',
      course: 'BSBA - 3',
      lec: 3,
      oe: 18,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'GARCIA, ANDREA'
    },
    {
      code: 'H78',
      version: 2018,
      subjectId: 'MARK 2023',
      title: 'Marketing Management',
      course: 'BSBA - 4',
      lec: 3,
      oe: 30,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'LOPEZ, KEVIN'
    },
    {
      code: 'I89',
      version: 2018,
      subjectId: 'COMP 4043',
      title: 'Software Engineering',
      course: 'BSIT - 4',
      lec: 3,
      oe: 15,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'MERCADO, JESSA'
    },
    {
      code: 'J90',
      version: 2018,
      subjectId: 'ECON 1013',
      title: 'Microeconomics',
      course: 'BSBA - 1',
      lec: 3,
      oe: 23,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'SANTOS, RAYMUND'
    },
    {
      code: 'K91',
      version: 2018,
      subjectId: 'COMP 2033',
      title: 'Database Management Systems',
      course: 'BSIT - 2',
      lec: 3,
      oe: 26,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'REYES, PAULINE'
    },

    // --- Additional 15 new exam entries ---
    {
      code: 'L01',
      version: 2018,
      subjectId: 'COMP 2043',
      title: 'Computer Organization',
      course: 'BSIT - 2',
      lec: 3,
      oe: 29,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'SALVADOR, ERWIN'
    },
    {
      code: 'M02',
      version: 2018,
      subjectId: 'HUMN 1013',
      title: 'Art Appreciation',
      course: 'BSAC - 1',
      lec: 3,
      oe: 12,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'ROSALES, JEN'
    },
    {
      code: 'N03',
      version: 2018,
      subjectId: 'PSYC 1013',
      title: 'General Psychology',
      course: 'BSBA - 2',
      lec: 3,
      oe: 16,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'RIVERA, MARICAR'
    },
    {
      code: 'O04',
      version: 2018,
      subjectId: 'COMP 3023',
      title: 'Information Assurance and Security',
      course: 'BSIT - 3',
      lec: 3,
      oe: 21,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'VILLAR, EMMANUEL'
    },
    {
      code: 'P05',
      version: 2018,
      subjectId: 'COMP 4053',
      title: 'Capstone Project 1',
      course: 'BSIT - 4',
      lec: 3,
      oe: 27,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'BAUTISTA, IVY'
    },
    {
      code: 'Q06',
      version: 2018,
      subjectId: 'ENTR 1013',
      title: 'The Entrepreneurial Mind',
      course: 'BSBA - 1',
      lec: 3,
      oe: 24,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'MORALES, JUSTINE'
    },
    {
      code: 'R07',
      version: 2018,
      subjectId: 'COMP 4063',
      title: 'Capstone Project 2',
      course: 'BSIT - 4',
      lec: 3,
      oe: 34,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'SALONGA, JOY'
    },
    {
      code: 'S08',
      version: 2018,
      subjectId: 'MATH 1033',
      title: 'Discrete Mathematics',
      course: 'BSIT - 1',
      lec: 3,
      oe: 17,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'DEL ROSARIO, MIGUEL'
    },
    {
      code: 'T09',
      version: 2018,
      subjectId: 'COMP 2013',
      title: 'Computer Programming 2',
      course: 'BSIT - 2',
      lec: 3,
      oe: 11,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'YAP, KRISTINE'
    },
    {
      code: 'U10',
      version: 2018,
      subjectId: 'HIST 1023',
      title: 'Readings in Philippine History',
      course: 'BSAC - 1',
      lec: 3,
      oe: 35,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'LEGASPI, MARK'
    },
    {
      code: 'V11',
      version: 2018,
      subjectId: 'COMP 3013',
      title: 'Human-Computer Interaction',
      course: 'BSIT - 3',
      lec: 3,
      oe: 32,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'RAMIREZ, NINA'
    },
    {
      code: 'W12',
      version: 2018,
      subjectId: 'COMP 3063',
      title: 'Mobile Application Development',
      course: 'BSIT - 3',
      lec: 3,
      oe: 36,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'FLORES, DANIEL'
    },
    {
      code: 'X13',
      version: 2018,
      subjectId: 'COMP 2073',
      title: 'Object-Oriented Programming',
      course: 'BSIT - 2',
      lec: 3,
      oe: 14,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'CRUZ, LARA'
    },
    {
      code: 'Y14',
      version: 2018,
      subjectId: 'COMP 3083',
      title: 'Network Administration',
      course: 'BSIT - 3',
      lec: 3,
      oe: 31,
      dept: 'SICT',
      day: '',
      time: '',
      room: '',
      instructor: 'TAN, RALPH'
    },
    {
      code: 'Z15',
      version: 2018,
      subjectId: 'MGMT 3053',
      title: 'Strategic Management',
      course: 'BSBA - 4',
      lec: 3,
      oe: 37,
      dept: 'SABH',
      day: '',
      time: '',
      room: '',
      instructor: 'TORRES, ANGELA'
    }
  ];

   this.ngOnInit(); void 
  console.log('Imported Exams:', this.exams);
}

scheduleData: ScheduleRow[] = [];

  ngOnInit() {
    this.generateSchedule();
  }
  
  generateSchedule() {
    const sections = [...new Set(this.exams.map(e => e.course))];

    this.scheduleData = sections.map(section => {
      const row: (ExamCell | null)[] = this.timeSlots.map(time => {
        const exam = this.exams.find(e => e.course === section && e.time === time);
        if (exam) {
          let color = this.assignColor(exam.subjectId);
          return { subjectCode: exam.subjectId, color };
        }
        return null;
      });
      return { section, schedule: row };
    });
  }

  assignColor(subjectCode: string): string {
    if (subjectCode.startsWith('MATH')) return '#FFD966'; // yellow
    if (subjectCode.startsWith('CFED')) return '#9BC2E6'; // blue
    if (subjectCode.startsWith('ARCH')) return '#C27BA0'; // pink
    if (subjectCode.startsWith('ENGL')) return '#A9D18E'; // green
    return '#D9D9D9'; // default gray
  }

}




 


 










  




