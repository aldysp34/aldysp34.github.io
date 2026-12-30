import examDashboard from '../assets/exam-dashboard.webp'
import examQuestions from '../assets/exam-questions.webp'
import examTests from '../assets/exam-tests.webp'
import qitaBills from '../assets/qita-bills.webp'
import qitaHome from '../assets/qita-home.webp'
import qitaPortfolio from '../assets/qita-portfolio.webp'
import qlolaApproval from '../assets/qlola-approval.webp'
import qlolaHome from '../assets/qlola-home.webp'
import qlolaLogin from '../assets/qlola-login.webp'
import schoolForm from '../assets/school-form.webp'
import schoolHome from '../assets/school-home.webp'
import setokoMerchant from '../assets/setoko-merchant.webp'

export interface Picture {
  src: string
  width: number
  height: number
  /** Describes the picture. Also shown under it when enlarged. */
  alt: string
}

const phone = { width: 716, height: 1561 }
const screen = { width: 1600, height: 1000 }

export const qlolaImages: Picture[] = [
  { src: qlolaLogin, ...phone, alt: 'Qlola Mobile login screen on two phones' },
  {
    src: qlolaHome,
    ...phone,
    alt: 'Qlola Mobile home screen with total balance and recent transactions',
  },
  { src: qlolaApproval, ...phone, alt: 'Approving a transfer in Qlola Mobile' },
]

export const qitaImages: Picture[] = [
  { src: qitaHome, ...phone, alt: 'Qita by BRI login and home screens' },
  { src: qitaBills, ...phone, alt: 'Paying electricity and internet bills in Qita by BRI' },
  {
    src: qitaPortfolio,
    ...phone,
    alt: 'Savings, investments and loans in the Qita by BRI portfolio screen',
  },
]

export const setokoImages: Picture[] = [
  { src: setokoMerchant, width: 1276, height: 941, alt: 'Setoko merchant website' },
]

export const examImages: Picture[] = [
  { src: examTests, ...screen, alt: 'List of available exams for a student, with demo data' },
  {
    src: examQuestions,
    ...screen,
    alt: 'Teacher page for managing exam questions, with demo data',
  },
  { src: examDashboard, ...screen, alt: 'Teacher dashboard with totals, using demo data' },
]

export const schoolImages: Picture[] = [
  { src: schoolHome, ...screen, alt: 'Home page of the school website' },
  { src: schoolForm, ...screen, alt: 'Online registration form for new students' },
]
