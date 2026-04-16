import React from 'react';
import type { ResumeData, Experience, Education, Skill } from '../../types/resume';
import { User, Briefcase, GraduationCap, Code, Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import './ResumeForm.css';

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    handleChange('personalInfo', { ...data.personalInfo, [name]: value });
  };

  const addExperience = () => {
    const newExp: Experience = { id: uuidv4(), company: '', position: '', startDate: '', endDate: '', description: '' };
    handleChange('experiences', [...data.experiences, newExp]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    handleChange('experiences', data.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp));
  };

  const removeExperience = (id: string) => {
    handleChange('experiences', data.experiences.filter(exp => exp.id !== id));
  };

  const addEducation = () => {
    const newEdu: Education = { id: uuidv4(), school: '', major: '', startDate: '', endDate: '' };
    handleChange('educations', [...data.educations, newEdu]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    handleChange('educations', data.educations.map(edu => edu.id === id ? { ...edu, [field]: value } : edu));
  };

  const removeEducation = (id: string) => {
    handleChange('educations', data.educations.filter(edu => edu.id !== id));
  };

  const addSkill = () => {
    const newSkill: Skill = { id: uuidv4(), name: '' };
    handleChange('skills', [...data.skills, newSkill]);
  };

  const updateSkill = (id: string, value: string) => {
    handleChange('skills', data.skills.map(s => s.id === id ? { ...s, name: value } : s));
  };

  const removeSkill = (id: string) => {
    handleChange('skills', data.skills.filter(s => s.id !== id));
  };

  return (
    <div className="resume-form-container">
      {/* 个人信息 */}
      <section className="form-section">
        <div className="form-section-header">
          <h2><User size={18} /> 基本信息</h2>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>姓名</label>
            <input type="text" name="name" className="input-base" value={data.personalInfo.name} onChange={handlePersonalInfoChange} placeholder="张三" />
          </div>
          <div className="form-group">
            <label>性别</label>
            <input type="text" name="gender" className="input-base" value={data.personalInfo.gender} onChange={handlePersonalInfoChange} placeholder="男 / 女" />
          </div>
        </div>
        <div className="form-group">
          <label>期望职位</label>
          <input type="text" name="title" className="input-base" value={data.personalInfo.title} onChange={handlePersonalInfoChange} placeholder="前端开发工程师" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>邮箱</label>
            <input type="email" name="email" className="input-base" value={data.personalInfo.email} onChange={handlePersonalInfoChange} placeholder="example@email.com" />
          </div>
          <div className="form-group">
            <label>电话</label>
            <input type="tel" name="phone" className="input-base" value={data.personalInfo.phone} onChange={handlePersonalInfoChange} placeholder="138xxxx0000" />
          </div>
        </div>
        <div className="form-group">
          <label>地址</label>
          <input type="text" name="address" className="input-base" value={data.personalInfo.address} onChange={handlePersonalInfoChange} placeholder="北京市朝阳区" />
        </div>
        <div className="form-group">
          <label>个人总结</label>
          <textarea name="summary" className="input-base textarea-base" value={data.personalInfo.summary} onChange={handlePersonalInfoChange} placeholder="简短介绍下自己的优势..." />
        </div>
      </section>

      {/* 工作经历 */}
      <section className="form-section">
        <div className="form-section-header">
          <h2><Briefcase size={18} /> 工作经历</h2>
        </div>
        <div className="list-container">
          {data.experiences.map((exp) => (
            <div key={exp.id} className="list-item-card" style={{ marginBottom: '1rem' }}>
              <button className="btn-remove" onClick={() => removeExperience(exp.id)} title="删除"><Trash2 size={16} /></button>
              <div className="form-row" style={{ marginTop: '0.5rem' }}>
                <div className="form-group">
                  <label>公司名称</label>
                  <input type="text" className="input-base" value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>职位</label>
                  <input type="text" className="input-base" value={exp.position} onChange={e => updateExperience(exp.id, 'position', e.target.value)} />
                </div>
              </div>
              <div className="form-row" style={{ marginTop: '0.5rem' }}>
                <div className="form-group">
                  <label>开始时间</label>
                  <input type="text" className="input-base" value={exp.startDate} onChange={e => updateExperience(exp.id, 'startDate', e.target.value)} placeholder="2022-06" />
                </div>
                <div className="form-group">
                  <label>结束时间</label>
                  <input type="text" className="input-base" value={exp.endDate} onChange={e => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="至今" />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: '0.5rem' }}>
                <label>工作内容与成果</label>
                <textarea className="input-base textarea-base" value={exp.description} onChange={e => updateExperience(exp.id, 'description', e.target.value)} />
              </div>
            </div>
          ))}
          <button className="btn-base btn-outline btn-add" onClick={addExperience}>
            <Plus size={16} /> 添加工作经历
          </button>
        </div>
      </section>

      {/* 教育经历 */}
      <section className="form-section">
        <div className="form-section-header">
          <h2><GraduationCap size={18} /> 教育经历</h2>
        </div>
        <div className="list-container">
          {data.educations.map((edu) => (
            <div key={edu.id} className="list-item-card" style={{ marginBottom: '1rem' }}>
              <button className="btn-remove" onClick={() => removeEducation(edu.id)} title="删除"><Trash2 size={16} /></button>
              <div className="form-row" style={{ marginTop: '0.5rem' }}>
                <div className="form-group">
                  <label>学校名称</label>
                  <input type="text" className="input-base" value={edu.school} onChange={e => updateEducation(edu.id, 'school', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>专业</label>
                  <input type="text" className="input-base" value={edu.major} onChange={e => updateEducation(edu.id, 'major', e.target.value)} />
                </div>
              </div>
              <div className="form-row" style={{ marginTop: '0.5rem' }}>
                <div className="form-group">
                  <label>开始时间</label>
                  <input type="text" className="input-base" value={edu.startDate} onChange={e => updateEducation(edu.id, 'startDate', e.target.value)} placeholder="2018-09" />
                </div>
                <div className="form-group">
                  <label>结束时间</label>
                  <input type="text" className="input-base" value={edu.endDate} onChange={e => updateEducation(edu.id, 'endDate', e.target.value)} placeholder="2022-06" />
                </div>
              </div>
            </div>
          ))}
          <button className="btn-base btn-outline btn-add" onClick={addEducation}>
            <Plus size={16} /> 添加教育经历
          </button>
        </div>
      </section>

      {/* 专业技能 */}
      <section className="form-section">
        <div className="form-section-header">
          <h2><Code size={18} /> 专业技能</h2>
        </div>
        <div className="list-container" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {data.skills.map((skill) => (
            <div key={skill.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input type="text" className="input-base" value={skill.name} onChange={e => updateSkill(skill.id, e.target.value)} placeholder="React / Vue" />
              <button className="btn-remove" style={{ position: 'relative', top: 0, right: 0 }} onClick={() => removeSkill(skill.id)}><Trash2 size={16} /></button>
            </div>
          ))}
          <button className="btn-base btn-outline btn-add" onClick={addSkill}>
            <Plus size={16} /> 添加技能
          </button>
        </div>
      </section>
    </div>
  );
};
