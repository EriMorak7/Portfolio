"use client";
import React from 'react';
import SectionNav from './SectionNav';

export default function Resume({ activeSection, setActiveSection }) {
  return (
    <section id="resume" className={`resume ${activeSection === 'resume' ? 'active' : ''}`}>
      <div className="section-inner">
        <SectionNav activeSection={activeSection} setActiveSection={setActiveSection} />

        <div className="section-content">
          <div className="section-label">
            <span>RESUME</span>
            <div className="label-line"></div>
          </div>
          <h2 className="section-title">CHECK MY RESUME</h2>

          <div className="resume-grid">
            {/* Left Column */}
            <div className="resume-col">
              <h3 className="resume-heading">Summary</h3>
              <div className="resume-item">
                <h4>Morakinyo Erioluwa</h4>
                <p>Computer Science graduate with First Class Honours (GPA 4.54/5.00) whose final-year research project built a real-time American Sign Language alphabet recognition system using a fine-tuned MobileNetV2 CNN. Interested in efficient, explainable machine learning for low-resource devices and the systems that run it. Currently Chief Technology Officer at HeartSavers Africa and a volunteer Web Developer, with hands-on experience in Python, JavaScript, React and Django.</p>
                <ul>
                  <li>Ibadan, Nigeria</li>
                  <li>+234 810 039 8302</li>
                  <li>erimorakinyo7@gmail.com</li>
                </ul>
              </div>

              <h3 className="resume-heading">Education</h3>
              <div className="resume-item">
                <h4>B.Sc. Computer Science – First Class Honours</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> February 2022 – August 2025</p>
                <p className="resume-location">Koladaisi University, Ibadan, Nigeria</p>
                <p>GPA: 4.54/5.00</p>
                <ul>
                  <li>Final Year Project Grade: 89/100 — ‘Converting Hand Gestures to Text Using Convolutional Neural Networks’</li>
                  <li>Awarded a Merit-Based Scholarship covering 25% of tuition fees</li>
                  <li>Relevant Coursework: Artificial Intelligence, Mathematics, Statistics, Operating Systems, Computer Networks, Data Structures &amp; Algorithms, Database Management Systems</li>
                  <li>Served as Public Relations Officer and Academic Officer for the Nigerian Association of Computing Students (NACOS)</li>
                </ul>
              </div>

              <div className="resume-item">
                <h4>Secondary Education (WAEC)</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> September 2015 – June 2021</p>
                <p className="resume-location">Seed of Life College</p>
                <p>WAEC Result: 1 A, 5 Bs, 3 Cs</p>
                <ul>
                  <li>Elected Health Prefect; responsible for student well-being and first-response care</li>
                </ul>
              </div>

              <h3 className="resume-heading">Leadership Experience</h3>
              <div className="resume-item">
                <h4>Academic Officer – NACOS</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> October 2024 – June 2025</p>
                <p className="resume-location">NACOS – Koladaisi University Chapter</p>
                <ul>
                  <li>Organised technical workshops, managed member communications, and supported the executive committee.</li>
                  <li>Organised a coding competition and an inter-university debate during NACOS Week.</li>
                </ul>
              </div>
              <div className="resume-item">
                <h4>Public Relations Officer – NACOS</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> October 2022 – June 2023</p>
                <p className="resume-location">NACOS – Koladaisi University Chapter</p>
                <ul>
                  <li>Elected officer responsible for managing communications and public engagement for a chapter of 150+ members; acted as primary liaison between the association, students, and faculty.</li>
                  <li>Executed a digital engagement strategy across social media platforms that increased event participation during NACOS Week and grew the chapter’s online following.</li>
                </ul>
              </div>
              <div className="resume-item">
                <h4>Health Prefect</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> September 2020 – June 2021</p>
                <p className="resume-location">Seed of Life College</p>
                <ul>
                  <li>Elected by the school to oversee the health and safety of the student body.</li>
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div className="resume-col">
              <h3 className="resume-heading">Work &amp; Research Experience</h3>
              <div className="resume-item">
                <h4>Chief Technology Officer (CTO)</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> June 2026 – Present</p>
                <p className="resume-location">HeartSavers Africa</p>
                <ul>
                  <li>Lead the organization’s technology strategy, oversee the development and maintenance of multiple websites, and coordinate technical projects with volunteers and external partners.</li>
                  <li>Designed, developed, and maintain the official website for HeartSavers Africa, ensuring performance, security, and accessibility.</li>
                  <li>Collaborate with leadership to implement technology solutions supporting community outreach, CPR training, and educational initiatives.</li>
                </ul>
              </div>

              <div className="resume-item">
                <h4>Web Developer (Volunteer)</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> May 2026 – Nov 2026</p>
                <p className="resume-location">Africa of Our Dream Education Initiative (AODIAfrica)</p>
                <ul>
                  <li>Developed and maintained the organisation’s website to support its educational outreach mission across Africa.</li>
                  <li>Collaborated with the team to improve user experience and ensure the site effectively communicated the initiative’s programmes and impact.</li>
                </ul>
              </div>

              <div className="resume-item">
                <h4>Final Year Research Project – Converting Hand Gestures to Text Using CNNs</h4>
                <p className="resume-date"><i className="bi bi-calendar"></i> October 2024 – August 2025</p>
                <p className="resume-location">Koladaisi University (Assistive Technology)</p>
                <ul>
                  <li>Led end-to-end development of a real-time system that converts American Sign Language alphabet gestures (28 classes: A–Z, Space, Nothing) into text; owned the full pipeline from data preparation and model training to evaluation and a live webcam recognition application.</li>
                  <li><strong>Model Development:</strong> Fine-tuned a MobileNetV2 CNN (ImageNet weights, last 100 layers unfrozen, 2.59M parameters) in TensorFlow/Keras on the Kaggle ASL Alphabet dataset (up to 2,100 images per class, 80/20 train/validation split); applied rotation, flip, brightness and contrast augmentation, dropout, and learning-rate scheduling with early stopping.</li>
                  <li><strong>Analysis:</strong> Evaluated with accuracy, top-5 accuracy, per-class precision/recall/F1 and a confusion matrix, reaching 99.99% training and 100% validation accuracy.</li>
                  <li><strong>Application Development:</strong> Built a desktop application using OpenCV and MediaPipe hand tracking for real-time video capture, classification and text output, with under 30 ms average inference per frame and over 30 FPS on CPU.</li>
                  <li>Delivered a technical thesis under significant resource constraints, taking the project from concept to a working demonstration.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Professional Skills */}
          <div className="pro-skills-section">
            <h3 className="resume-heading">Skills &amp; Additional Information</h3>
            <div className="skills-list">
              <div className="skill-category">
                <strong>Languages:</strong> English (Fluent), Yoruba (Native)
              </div>
              <div className="skill-category">
                <strong>Programming:</strong> Python (TensorFlow/Keras, scikit-learn, NumPy, pandas, Matplotlib, Seaborn), JavaScript
              </div>
              <div className="skill-category">
                <strong>Machine Learning &amp; Computer Vision:</strong> Convolutional Neural Networks, transfer learning, data augmentation, model evaluation, OpenCV, MediaPipe
              </div>
              <div className="skill-category">
                <strong>Web Development:</strong> HTML, CSS, Bootstrap, React
              </div>
              <div className="skill-category">
                <strong>Frameworks:</strong> Django
              </div>
              <div className="skill-category">
                <strong>Tools &amp; Platforms:</strong> Git, GitHub, VS Code, Linux
              </div>
              <div className="skill-category">
                <strong>Online Training:</strong> Coursera, Udemy, freeCodeCamp (self-directed learning in web development and programming)
              </div>
              <div className="skill-category">
                <strong>Interests:</strong> Artificial Intelligence, Machine Learning, MLOps, DevOps
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
