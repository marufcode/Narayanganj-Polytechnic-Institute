// ইংরেজি অনুবাদ: প্রতিটি সিলেক্টরের এলিমেন্টগুলোর ক্রম অনুযায়ী
const depts = ['Computer', 'Electrical', 'Civil', 'Textile'];
const phone = 'Mobile';
const EN = {
  '.topbar__group:first-child span': ['Approved by Bangladesh Technical Education Board (BTEB)', 'Institute code: 51040'],
  '.brand__name, .footer__brand span, .map__info strong, .hero__title': Array(4).fill('Narayanganj Polytechnic Institute'),
  '.brand__en, .hero__en': ['Narayanganj, Bangladesh', 'Diploma-in-Engineering'],
  '.nav a': ['About', 'Scholarships', 'Courses', 'Results', 'Contact', 'Location'],
  '.badge': ['Institute code: 51040'],
  '.hero__lead': ['The first polytechnic institute established in Narayanganj district. Admission is open for the 4-year Diploma-in-Engineering courses.'],
  '.hero__actions .btn': ['Call for admission', 'View courses', 'Official BTEB results', 'Quick result check'],
  '.depts button': depts,
  '.section__title': ['About us', 'Scholarships', 'Courses', 'Check results', 'Contact', 'Our location'],
  '#about > .wrap > div p': [
    'Narayanganj Polytechnic Institute is located at Shimrail, Siddhirganj. It is the first polytechnic institute established in Narayanganj district.',
    'Approved by the Bangladesh Technical Education Board (BTEB), it offers 4-year Diploma-in-Engineering courses in Computer, Electrical, Civil and Textile departments. Institute code: 51040.',
    'After the diploma, students can choose a job, higher study or their own venture.',
    'Being close to Chittagong Road, it is easy to reach from Narayanganj and nearby areas. Government and institute scholarships are available.'
  ],
  '.principal h3': ['Engineer Abdul Baki'],
  '.principal p': ['Principal<br>Narayanganj Polytechnic Institute'],
  '.section__sub': ['Students can receive both government and institute scholarships.', 'Every course is a 4-year Diploma-in-Engineering.', 'Each button opens the result site in a new tab.', '“Quick result check” is a private site (BTEB Results Zone). Confirm on the official site.', 'Call or email us about admission and other information.', 'Enter Muktinagar Road from the Noyaati intersection on Chittagong Road.'],
  '.grant span': ['Government scholarship', 'Institute scholarship'],
  '.grant strong': ['Tk 40,000', 'Tk 24,000'],
  '.course h3': depts,
  '.course__more': Array(4).fill('See details'),
  '.info-list small': [phone, phone, 'Email', 'Facebook page', 'Address'],
  '.info-list li:last-child': ['<small>Address</small>253/4 Asan Manzil, Muktinagar, Noyaati, Chittagong Road, Shimrail, Siddhirganj, Narayanganj'],
  '.map__info p': ['<strong>Narayanganj Polytechnic Institute</strong>Asan Manzil, 253/4 Muktinagar Road, Noyaati, Chittagong Road, Shimrail, Siddhirganj, Narayanganj 1430'],
  '.map__info .btn': ['Open in Google Maps'],
  '.footer .wrap > div:last-child': ['Institute code: 51040'],
  '.info h3': depts.map((d) => d + ' Engineering'),
  '.info p': [
    'Hands-on study of software, hardware and networks: programming, databases, web and app development, networking, graphic design and IT support.',
    'Graduates can work as software or web developers, network technicians or in IT support, including remote and outsourced work.',
    'You can also study BSc in CSE or IT, freelance, or start your own IT venture.',
    'Learn how electricity is generated, delivered and controlled: circuits, motors, transformers, power systems, automation, panel design, metering and protection.',
    'Practice panel wiring, motor control, substation maintenance and fault finding. Jobs include PDB, DPDC, DESCO, Palli Bidyut, power plants and factories.',
    'BSc engineering, jobs abroad or your own electrical business are also possible.',
    'Design, build and maintain buildings, bridges, roads, dams and sanitation: drawing, surveying, structural design, construction technology and project management.',
    'Work with construction and real estate firms, Roads and Highways, LGED and development projects. The profession is also in demand abroad.',
    'Further options include BSc in Civil, freelance CAD design, consultancy and contracting.',
    'Learn the whole process from fibre to fabric and garments: spinning, weaving, knitting, dyeing, printing, finishing and quality control.',
    'Work in production, quality control and merchandising at mills and garment factories. Narayanganj is a major knitwear hub with many factories nearby.',
    'You can study BSc in Textile Engineering, build a career in a buying house, or start a textile business.'
  ],
  '.info form button': Array(4).fill('Close'),
  '.tag b': ['15 years', '1st', '4 years', 'Tk 40,000'],
  '.tag span': ['Of success', 'Polytechnic in the district', 'Diploma-in-Engineering', 'Government scholarship'],
  '#info-call h3': ['Call for admission'],
  '#info-call p': ['Call either number from your phone.'],
  '#info-call form button': ['Close']
};
