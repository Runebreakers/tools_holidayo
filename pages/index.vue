<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <!-- Header/Hero Section -->
        <header class="relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
            <div class="container mx-auto px-6 py-20 relative z-10">
                <div class="flex flex-col lg:flex-row items-center gap-12">
                    <!-- Profile Image -->
                    <div class="relative">
                        <div class="w-64 h-64 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
                            <div class="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                                <img 
                                    src="/public/img/profilovka.png" 
                                    alt="Samuel Bartoš" 
                                    class="w-60 h-60 rounded-full object-cover border-4 border-gray-900"
                                />
                            </div>
                        </div>
                        <div class="absolute -bottom-2 -right-2 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                            <Icon icon="ph:check-bold" class="w-8 h-8 text-white" />
                        </div>
                    </div>
                    
                    <!-- Hero Content -->
                    <div class="flex-1 text-center lg:text-left">
                        <h1 class="text-5xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Samuel Bartoš
                        </h1>
                        <h2 class="text-2xl lg:text-3xl text-gray-300 mb-6">Frontend Developer</h2>
                        <p class="text-lg text-gray-400 mb-8 max-w-2xl">
                            Passionate developer with 1+ years of experience crafting beautiful, 
                            scalable web applications. Specialized in React.js, Next.js, Vue.js, and modern web technologies.
                        </p>
                        
                        <!-- Action Buttons -->
                        <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <NuxtLink to="/tools" class="btn-primary">
                                <Icon icon="ph:wrench-duotone" class="w-5 h-5" />
                                View Tools
                            </NuxtLink>
                            <button @click="scrollToContact" class="btn-secondary">
                                <Icon icon="ph:chat-circle-duotone" class="w-5 h-5" />
                                Get In Touch
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Floating Elements -->
            <div class="absolute top-20 right-20 w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
            <div class="absolute bottom-20 left-20 w-6 h-6 bg-purple-500 rounded-full animate-bounce"></div>
        </header>

        <!-- Skills Section -->
        <section class="py-20 bg-gray-800/50">
            <div class="container mx-auto px-6">
                <h2 class="text-4xl font-bold text-center mb-16">
                    <Icon icon="ph:code-duotone" class="inline w-10 h-10 mr-3" />
                    Technical Skills
                </h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Frontend -->
                    <div class="skill-card">
                        <div class="skill-header">
                            <Icon icon="ph:browser-duotone" class="w-8 h-8 text-blue-400" />
                            <h3 class="text-xl font-semibold">Frontend</h3>
                        </div>
                        <div class="skill-list">
                            <div class="skill-item">
                                <span>React.js / Next.js / Vue.js / Nuxt.js</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 95%"></div>
                                </div>
                            </div>
                            <div class="skill-item">
                                <span>TypeScript</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 91%"></div>
                                </div>
                            </div>
                            <div class="skill-item">
                                <span>Tailwind CSS</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 80%"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Backend -->
                    <div class="skill-card">
                        <div class="skill-header">
                            <Icon icon="famicons:server-outline" class="w-8 h-8 text-green-400" />
                            <h3 class="text-xl font-semibold">Backend</h3>
                        </div>
                        <div class="skill-list">
                            <div class="skill-item">
                                <span>PostgreSQL</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 55%"></div>
                                </div>
                            </div>
                            <div class="skill-item">
                                <span>Supabase (PostgreSQL-based)</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 90%"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Tools -->
                    <div class="skill-card">
                        <div class="skill-header">
                            <Icon icon="ph:toolbox-duotone" class="w-8 h-8 text-purple-400" />
                            <h3 class="text-xl font-semibold">Tools & Others</h3>
                        </div>
                        <div class="skill-list">
                            <div class="skill-item">
                                <span>Git / GitHub</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 97%"></div>
                                </div>
                            </div>
                            <div class="skill-item">
                                <span>REST APIs</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 80%"></div>
                                </div>
                            </div>
                            <div class="skill-item">
                                <span>AI utilization</span>
                                <div class="skill-bar">
                                    <div class="skill-progress" style="width: 85%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Experience Section -->
        <section class="py-20">
            <div class="container mx-auto px-6">
                <h2 class="text-4xl font-bold text-center mb-16">
                    <Icon icon="ph:briefcase-duotone" class="inline w-10 h-10 mr-3" />
                    Experience
                </h2>
                
                <div class="max-w-4xl mx-auto">
                    <div class="experience-timeline">
                        <!-- Experience Item 1 -->
                        <div
                            v-for="(experience, index) in experienceData" 
                            :key="index"
                            class="experience-item">
                            <div class="experience-marker"></div>
                            <div class="experience-content">
                                <div class="experience-header">
                                    <h3 class="text-2xl font-semibold text-blue-400">{{experience.position}}</h3>
                                    <span class="text-gray-400">{{experience.period}}</span>
                                </div>
                                <h4 class="text-lg text-gray-300 mb-3">{{experience.company}}</h4>
                                <p class="text-gray-400 mb-4">
                                    {{experience.description}}
                                </p>
                                <div class="flex flex-wrap gap-2">
                                    <span 
                                        v-for="tech in experience.technologies" 
                                        :key="tech"
                                        class="tech-tag" 
                                    >
                                        {{tech}}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Projects Section -->
        <section class="py-20 bg-gray-800/50">
            <div class="container mx-auto px-6">
                <h2 class="text-4xl font-bold text-center mb-16">
                    <Icon icon="ph:rocket-duotone" class="inline w-10 h-10 mr-3" />
                    Featured Projects
                </h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div 
                        v-for="(project, index) in projectsData" 
                        :key="index"
                        class="project-card"
                    >
                        <div class="project-image">
                            <Icon :icon="project.icon" class="w-20 h-20" :class="project.iconColor" />
                        </div>
                        <div class="project-content">
                            <h3 class="text-xl font-semibold mb-3">{{ project.title }}</h3>
                            <p class="text-gray-400 mb-4">{{ project.description }}</p>
                            <div class="flex flex-wrap gap-2 mb-4">
                                <span 
                                    v-for="tech in project.technologies" 
                                    :key="tech"
                                    class="tech-tag-small"
                                >
                                    {{ tech }}
                                </span>
                            </div>
                            <div class="flex gap-3">
                                <a 
                                    v-if="project.githubUrl" 
                                    :href="project.githubUrl" 
                                    target="_blank" 
                                    rel="noopener"
                                    class="project-link"
                                >
                                    <Icon icon="ph:github-logo-duotone" class="w-5 h-5" />
                                    Code
                                </a>
                                <a 
                                    v-if="project.liveUrl" 
                                    :href="project.liveUrl" 
                                    target="_blank" 
                                    rel="noopener"
                                    class="project-link"
                                >
                                    <Icon icon="ph:arrow-square-out-duotone" class="w-5 h-5" />
                                    Live Demo
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

       <!-- Contact Section -->
        <section id="contact" class="py-20">
            <div class="container mx-auto px-6">
                <h2 class="text-4xl font-bold text-center mb-16">
                    <Icon icon="ph:chat-circle-duotone" class="inline w-10 h-10 mr-3" />
                    Let's Connect
                </h2>
                
                <div class="max-w-2xl mx-auto">
                    <!-- Contact Info - Centered -->
                    <div class="space-y-8 mb-12">
                        <div class="contact-item justify-center">
                            <Icon icon="ph:envelope-duotone" class="w-8 h-8 text-blue-400" />
                            <div class="text-center">
                                <p class="text-gray-400">bartos.samuel2001@gmail.com</p>
                            </div>
                        </div>
                        
                        <div class="contact-item justify-center">
                            <Icon icon="ph:phone-duotone" class="w-8 h-8 text-green-400" />
                            <div class="text-center">
                                <p class="text-gray-400">+421 917 730 585</p>
                            </div>
                        </div>
                        
                        <div class="contact-item justify-center">
                            <Icon icon="ph:map-pin-duotone" class="w-8 h-8 text-purple-400" />
                            <div class="text-center">
                                <p class="text-gray-400">Bratislava, Slovakia</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Social Links -->
                    <div class="flex justify-center gap-4">
                        <a href="https://github.com/Runebreakers" target="_blank" rel="noopener" class="social-link">
                            <Icon icon="ph:github-logo-duotone" class="w-6 h-6" />
                        </a>
                        <a href="https://www.linkedin.com/in/samo-bartos-aa2133388" target="_blank" rel="noopener" class="social-link">
                            <Icon icon="ph:linkedin-logo-duotone" class="w-6 h-6" />
                        </a>
                        <a href="https://www.facebook.com/runebreakers/" target="_blank" rel="noopener" class="social-link">
                            <Icon icon="ph:facebook-logo-duotone" class="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="py-8 border-t border-gray-700">
            <div class="container mx-auto px-6 text-center">
                <p class="text-gray-400">
                    © 2025 Samuel Bartoš. Built with 
                    <Icon icon="ph:heart-duotone" class="inline w-4 h-4 text-red-400 mx-1" /> 
                    and Nuxt.js
                </p>
            </div>
        </footer>
    </div>
</template>

<script setup lang="ts">
import type ExperienceData from '~/types/client/experience-data'
import type ProjectData from '~/types/client/project-data'

const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

const experienceData = <ExperienceData[]>([
    {
        position: "Looking for more opportunities as a Frontend Developer",
        company: "Could be you!",
        period: "Full-time",
        description: "I look to gain more experience as a Frontend Developer. If you have an interesting project or position, feel free to reach out!",
        technologies: ["React.js", "Vue.js", "TypeScript", "Next.js", "Nuxt.js"]
    },
    {
        position: "Junior Frontend Developer",
        company: "Holidayo",
        period: "2024 - Present",
        description: "Contributing to the development of a travel booking platform using Vue.js, React.js, Next.js and Nuxt.js. Collaborating with cross-functional teams to enhance user experience and implement new features. Getting hands-on experience with PostgreSQL and Supabase for backend services. Integrating systems with third-party APIs.",
        technologies: ["Vue.js", "Nuxt.js", "PostgreSQL", "Supabase", "Tailwind CSS", "React.js", "Next.js"]
    },
    {
        position: "Frontend Trainee",
        company: "Scrimba Courses",
        period: "2024 - 2024",
        description: "Completed intensive frontend development training focusing on React.js and advanced JavaScript concepts.",
        technologies: ["React.js", "JavaScript", "TypeScript"]
    }
])

const projectsData = <ProjectData[]>([
    {
        title: "Travel Booking Platform",
        description: "Contributing to a complete travel booking system with real-time availability, payment processing, and admin dashboard for Holidayo.",
        technologies: ["React.js", "Next.js", "PostgreSQL", "Supabase", "Tailwind CSS"],
        icon: "ph:airplane-duotone",
        iconColor: "text-blue-400",
        githubUrl: "",
        liveUrl: "https://holidayo.com"
    },
    {
        title: "Vacation Template Generator",
        description: "Built a tool that generates professional vacation templates from tour URLs, featuring print-optimized layouts and content editing capabilities.",
        technologies: ["Vue.js", "Nuxt.js", "TinyMCE", "Tailwind CSS", ""],
        icon: "ph:file-text-duotone",
        iconColor: "text-green-400",
        githubUrl: "",
        liveUrl: "/tools/vacation-template"
    },
    {
        title: "Personal Portfolio",
        description: "Modern, responsive portfolio website showcasing my projects and skills with a developer CV design approach.",
        technologies: ["Nuxt.js", "Vue.js", "Tailwind CSS", "TypeScript"],
        icon: "ph:user-duotone",
        iconColor: "text-purple-400",
        githubUrl: "https://github.com/Runebreakers",
        liveUrl: "/"
    }
])

// SEO
useHead({
    title: 'Samuel Bartoš - Frontend Developer',
    meta: [
        { name: 'description', content: 'Frontend Developer specializing in React.js, Next.js, Nuxt.js, Vue.js, and modern web technologies. Building scalable web applications.' }
    ]
})


</script>

<style scoped>
/* Button Styles */
.btn-primary {
    @apply inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl;
}

.btn-secondary {
    @apply inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-600 text-gray-300 font-semibold rounded-lg hover:border-blue-500 hover:text-blue-400 transition-all duration-300;
}

/* Skill Cards */
.skill-card {
    @apply bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105;
}

.skill-header {
    @apply flex items-center gap-3 mb-6;
}

.skill-list {
    @apply space-y-4;
}

.skill-item {
    @apply space-y-2;
}

.skill-bar {
    @apply w-full bg-gray-700 rounded-full h-2 overflow-hidden;
}

.skill-progress {
    @apply h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out;
}

/* Experience Timeline */
.experience-timeline {
    @apply relative;
}

.experience-timeline::before {
    @apply absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500;
    content: '';
}

.experience-item {
    @apply relative pl-20 pb-12;
}

.experience-marker {
    @apply absolute left-6 top-2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-gray-900;
}

.experience-content {
    @apply bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300;
}

.experience-header {
    @apply flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3;
}

/* Tech Tags */
.tech-tag {
    @apply px-3 py-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 text-sm rounded-full border border-blue-500/30;
}

.tech-tag-small {
    @apply px-2 py-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 text-xs rounded-full border border-blue-500/30;
}

/* Project Cards */
.project-card {
    @apply bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105;
}

.project-image {
    @apply bg-gradient-to-br from-gray-700 to-gray-800 h-40 flex items-center justify-center;
}

.project-content {
    @apply p-6;
}

.project-link {
    @apply inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors duration-200;
}

/* Contact */
.contact-item {
    @apply flex items-center gap-4;
}

.social-link {
    @apply w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-600/20 transition-all duration-300;
}

.contact-form {
    @apply bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700;
}

.form-input {
    @apply w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200;
}
</style>