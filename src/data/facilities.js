import rehabStudioImg from '../assets/images/facility-rehab.jpg';
import treatmentRoomImg from '../assets/images/facility-room.jpg';
import aboutClinicImg from '../assets/images/about-clinic.jpg';
import heroPhysioImg from '../assets/images/hero-physio.jpg';

export const facilitiesData = [
  {
    id: 'modern-equipment',
    title: 'Modern Physiotherapy Equipment',
    category: 'Clinical Technology',
    image: heroPhysioImg,
    alt: 'Physiotherapist guiding a patient through shoulder mobility exercise with modern rehabilitation equipment',
    description:
      'Equipped with contemporary mobility tools, resistance systems, and therapeutic modalities selected to support safe, measurable progression.',
  },
  {
    id: 'rehab-exercise-area',
    title: 'Rehabilitation Exercise Area',
    category: 'Movement Studio',
    image: rehabStudioImg,
    alt: 'Spacious sunlit physiotherapy rehabilitation studio with reformer, resistance bands, and balance equipment',
    description:
      'A bright, open exercise studio featuring reformers, balance trainers, and functional movement stations for supervised strength and gait training.',
  },
  {
    id: 'treatment-rooms',
    title: 'Comfortable Treatment Rooms',
    category: 'Private Care',
    image: treatmentRoomImg,
    alt: 'Serene private physiotherapy treatment room with ergonomic therapy table and clean linens',
    description:
      'Quiet, private treatment suites fitted with ergonomic adjustable tables and warm lighting to keep every manual therapy session calm and unhurried.',
  },
  {
    id: 'patient-environment',
    title: 'Patient-Friendly & Hygienic Environment',
    category: 'Clean & Welcoming',
    image: aboutClinicImg,
    alt: 'Physiotherapist consulting with a patient in a bright, clean, and welcoming clinic room',
    description:
      'Accessible layout, strict sanitation protocols between sessions, and clear one-on-one consultation spaces designed around patient comfort.',
  },
];
