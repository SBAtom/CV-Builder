import React from 'react';
import type { ResumeData } from '../../types/resume';
import { User, Briefcase, GraduationCap, Code } from 'lucide-react';
import './ResumePreview.css';

interface Props {
  data: ResumeData;
}

export const ResumePreview: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="resume-paper">
      
      {/* Header */}
      <header className="resume-header">
        <h1 className="resume-name">{personalInfo.name}</h1>
        <div className="resume-title">{personalInfo.title}</div>
        <div className="resume-contact">
          {personalInfo.gender && <span>{personalInfo.gender}</span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="cv-section">
          <h2 className="cv-section-title"><User size={20} /> 个人总结</h2>
          <div className="cv-summary">
            {personalInfo.summary}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-title"><Briefcase size={20} /> 工作经历</h2>
          <div className="cv-list">
            {experiences.map(exp => (
              <div key={exp.id} className="cv-item">
                <div className="cv-item-header">
                  <div className="cv-item-title">{exp.company}</div>
                  <div className="cv-item-date">{exp.startDate} - {exp.endDate}</div>
                </div>
                <div className="cv-item-subtitle" style={{ marginBottom: '2mm' }}>{exp.position}</div>
                <div className="cv-item-desc">{exp.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {educations.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-title"><GraduationCap size={20} /> 教育经历</h2>
          <div className="cv-list">
            {educations.map(edu => (
              <div key={edu.id} className="cv-item">
                <div className="cv-item-header">
                  <div className="cv-item-title">{edu.school}</div>
                  <div className="cv-item-date">{edu.startDate} - {edu.endDate}</div>
                </div>
                <div className="cv-item-subtitle">{edu.major}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-title"><Code size={20} /> 专业技能</h2>
          <div className="cv-skills">
            {skills.map(skill => (
              <span key={skill.id} className="cv-skill-tag">
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
