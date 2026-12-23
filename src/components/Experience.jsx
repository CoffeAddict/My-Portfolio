import '../styles/experience.css'
import React from 'react'
import { Icons } from './Icons'
import { Title } from './Title'

const previousRoles = [
    { company: 'Dos al Cubo', role: 'Frontend Developer', dates: 'Sep 2023–Feb 2025', work: 'I built and maintained digital newspapers on Thinkindot CMS, translating editorial and business needs into pages readers could navigate. I used Lit, jQuery, and SCSS to shape how stories appeared on the site, and worked with Node.js and SQL when a change reached beyond the frontend.' },
    { company: 'Simplistic', role: 'Frontend Developer', dates: 'Aug 2020–Sep 2023', work: 'I worked with designers to build and maintain Shopify storefronts that felt specific to each brand. I translated their designs into Liquid templates and SCSS, using JavaScript and React for the interactive parts of the shopping experience.' },
    { company: 'Opratel', role: 'Vue.js Developer', dates: 'Oct 2019–Aug 2020', work: 'I helped the team move Todosgamers from a legacy PHP application to a platform we could maintain more easily. My focus was the Vue and TypeScript frontend, where I adapted layouts for phones and larger screens using SCSS, with Laravel supporting the backend.' },
    { company: 'FNET Systems', role: 'Frontend Developer', dates: 'Nov 2018–Oct 2019', work: 'I built web applications around the day-to-day work of public-sector and telecom teams, from tracking police inventory to supporting traffic cameras. My role centered on turning those workflows into Vue interfaces. I also worked with PHP, MySQL, and Node.js to connect the screens to the data each team needed.' }
]

export const Experience = React.forwardRef(function Experience (_props, ref) {
    return (
        <section className="experience" ref={ref}>
            <Icons iconName="svg-11"/>
            <Title text="Experience" elementType="h2"/>
            <div className="experience-content">
                <article className="current-role">
                    <h3>Scalestack</h3>
                    <p className="role-dates">Full-Stack Developer · Feb 2025–Present</p>
                    <p>I build interfaces that help people explore data and put it to work in AI-powered workflows. I use React, Next.js, and TypeScript for the frontend, with Zustand to manage state, React Flow to make workflows editable, and ECharts to visualize the data. As my role grew, I began working with the team on the APIs, data processing, and AWS infrastructure behind those interfaces, using Python, Go, and MongoDB. I use AI coding agents from planning through testing, and Playwright to check that workflows hold together end to end.</p>
                </article>
                <ol className="previous-roles" aria-label="Previous roles">
                    {previousRoles.map(({ company, role, dates, work }) => (
                        <li key={company}>
                            <h3>{company}</h3>
                            <p className="role-dates">{role} · {dates}</p>
                            <p>{work}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
})
