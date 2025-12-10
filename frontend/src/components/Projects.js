import React from 'react';

export default function Projects() {
  const projects = [
    { title: 'Portfolio Website', desc: 'My personal portfolio built with React' },
    { title: 'Todo App', desc: 'A task management app with local storage' }
  ];

  return (
    <section id="projects" style={{ background: '#fafafa', padding: '60px 20px' }}>
      <h2>Projects</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        {projects.map((p, i) => (
          <div key={i} style={{ border: '1px solid #ddd', padding: '20px', width: '200px' }}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
