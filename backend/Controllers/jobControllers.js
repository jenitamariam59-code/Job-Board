import Job from '../models/job.js';

// GET ALL JOBS

export const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE JOB

export const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// CREATE JOB

export const createJob = async (req, res) => {
    try {
        const newJob = await Job.create(req.body);

        res.status(201).json({
            message: "Job Posted Successfully",
            job: newJob
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// UPDATE JOB

export const updateJob = async (req, res) => {
    try {
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedJob) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json({
            message: "Job Updated Successfully",
            job: updatedJob
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// DELETE JOB

export const deleteJob = async (req, res) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);

        if (!deletedJob) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json({
            message: "Job Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};