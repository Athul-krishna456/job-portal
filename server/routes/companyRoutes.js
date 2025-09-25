import express from "express"
import { 
  changeJobApplicationStatus, 
  getCompanyData, 
  loginCompany, 
  postjob, 
  registerCompany,
  getCompanyJobApplicants,
  getCompanyPostedJobs,
  changeVisibility
} from "../controllers/companyController.js"

const router = express.Router()

// register a company
router.post("/register", registerCompany)

// company login
router.post('/login', loginCompany)

// get company data
router.get('/company', getCompanyData)

// post a job
router.post('/post-job', postjob)

// get applicants data from company
router.get('/applicants', getCompanyJobApplicants)

// get company job list
router.get('/list-jobs', getCompanyPostedJobs)

// change application status
router.post('/change-status', changeJobApplicationStatus)

// change applications visibility
router.post('/change-visibility', changeVisibility)

export default router
