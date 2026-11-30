package com.oneskill.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.oneskill.database.Resource;
import com.oneskill.database.Skill;
import com.oneskill.database.Topic;
import com.oneskill.database.ResourceRepository;
import com.oneskill.database.SkillRepository;
import com.oneskill.database.TopicRepository;
import com.oneskill.database.UserRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final SkillRepository skillRepository;
    private final TopicRepository topicRepository;
    private final ResourceRepository resourceRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String demoUserPassword;

    public DataSeeder(SkillRepository skillRepository, TopicRepository topicRepository, ResourceRepository resourceRepository,
            UserRepository userRepository, PasswordEncoder passwordEncoder,
            @Value("${app.demo-user-password:}") String demoUserPassword) {
        this.skillRepository = skillRepository;
        this.topicRepository = topicRepository;
        this.resourceRepository = resourceRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.demoUserPassword = demoUserPassword;
    }

    @Override
    public void run(String... args) {
        if (skillRepository.count() == 0) {
            seedSkillsAndRoadmaps();
        }
        if (userRepository.count() == 0 && !demoUserPassword.isBlank()) {
            com.oneskill.database.User testUser = new com.oneskill.database.User();
            testUser.setUsername("testuser");
            testUser.setEmail("test@oneskill.com");
            testUser.setPasswordHash(passwordEncoder.encode(demoUserPassword));
            testUser.setRole("STUDENT");
            userRepository.save(testUser);
        }
    }

    private void seedSkillsAndRoadmaps() {
        // 1. DSA
        Skill dsa = new Skill();
        dsa.setName("Data Structures and Algorithms (DSA)");
        dsa.setCategory("Computer Science");
        dsa.setDescription("Master problem solving by learning essential data structures and algorithms.");
        dsa.setEstimatedWeeks(12);
        dsa.setDifficulty("Intermediate");
        dsa = skillRepository.save(dsa);

        Topic arrays = createTopic(dsa, "Arrays & Strings", 1, 120, "Beginner");
        createResource(arrays, "Array Data Structure", "GeeksforGeeks", "ARTICLE", "https://www.geeksforgeeks.org/array-data-structure/", true);
        
        Topic linkedList = createTopic(dsa, "Linked Lists", 2, 180, "Beginner");
        createResource(linkedList, "Linked List Data Structure", "GeeksforGeeks", "ARTICLE", "https://www.geeksforgeeks.org/data-structures/linked-list/", true);

        Topic trees = createTopic(dsa, "Trees (Binary, BST)", 3, 240, "Intermediate");
        createResource(trees, "Tree Data Structure", "GeeksforGeeks", "ARTICLE", "https://www.geeksforgeeks.org/binary-tree-data-structure/", true);

        // 2. Spring Boot
        Skill spring = new Skill();
        spring.setName("Spring Boot");
        spring.setCategory("Backend Development");
        spring.setDescription("Learn the most popular Java framework for building robust REST APIs.");
        spring.setEstimatedWeeks(8);
        spring.setDifficulty("Intermediate");
        spring = skillRepository.save(spring);

        Topic springBasics = createTopic(spring, "Spring Fundamentals (IoC & DI)", 1, 120, "Beginner");
        createResource(springBasics, "Spring Core Framework", "Spring Docs", "DOCUMENTATION", "https://docs.spring.io/spring-framework/reference/core.html", true);

        Topic restApi = createTopic(spring, "REST APIs & Controllers", 2, 180, "Intermediate");
        createResource(restApi, "Building a RESTful Web Service", "Spring Guides", "ARTICLE", "https://spring.io/guides/gs/rest-service/", true);

        Topic dataJpa = createTopic(spring, "Spring Data JPA & Hibernate", 3, 240, "Intermediate");
        createResource(dataJpa, "Accessing Data with JPA", "Spring Guides", "ARTICLE", "https://spring.io/guides/gs/accessing-data-jpa/", true);

        // 3. React
        Skill react = new Skill();
        react.setName("React");
        react.setCategory("Frontend Development");
        react.setDescription("Build modern, interactive user interfaces with React.");
        react.setEstimatedWeeks(6);
        react.setDifficulty("Beginner");
        react = skillRepository.save(react);

        Topic components = createTopic(react, "React Components & Props", 1, 120, "Beginner");
        createResource(components, "React Official Docs - Components", "React.dev", "DOCUMENTATION", "https://react.dev/learn/your-first-component", true);
        
        Topic hooks = createTopic(react, "Hooks (useState, useEffect)", 2, 180, "Intermediate");
        createResource(hooks, "React Official Docs - Hooks", "React.dev", "DOCUMENTATION", "https://react.dev/reference/react", true);

        // 4. Python for Data Science
        Skill pythonDs = new Skill();
        pythonDs.setName("Python for Data Science");
        pythonDs.setCategory("Data Science");
        pythonDs.setDescription("Learn Python, Pandas, and NumPy for data analysis and visualization.");
        pythonDs.setEstimatedWeeks(10);
        pythonDs.setDifficulty("Intermediate");
        pythonDs = skillRepository.save(pythonDs);

        Topic pandas = createTopic(pythonDs, "Pandas DataFrames", 1, 150, "Beginner");
        createResource(pandas, "10 minutes to pandas", "Pandas Docs", "DOCUMENTATION", "https://pandas.pydata.org/docs/user_guide/10min.html", true);

        Topic matplotlib = createTopic(pythonDs, "Data Visualization with Matplotlib", 2, 120, "Intermediate");
        createResource(matplotlib, "Matplotlib Tutorials", "Matplotlib Docs", "DOCUMENTATION", "https://matplotlib.org/stable/tutorials/index.html", true);

        // 5. DevOps & CI/CD
        Skill devops = new Skill();
        devops.setName("DevOps & CI/CD");
        devops.setCategory("Cloud & DevOps");
        devops.setDescription("Learn Docker, GitHub Actions, and continuous integration concepts.");
        devops.setEstimatedWeeks(8);
        devops.setDifficulty("Advanced");
        devops = skillRepository.save(devops);

        Topic docker = createTopic(devops, "Docker Fundamentals", 1, 180, "Intermediate");
        createResource(docker, "Docker Getting Started", "Docker Docs", "DOCUMENTATION", "https://docs.docker.com/get-started/", true);

        Topic ci = createTopic(devops, "GitHub Actions CI/CD", 2, 200, "Advanced");
        createResource(ci, "Understanding GitHub Actions", "GitHub Docs", "DOCUMENTATION", "https://docs.github.com/en/actions/learn-github-actions/understanding-github-actions", true);

        // 6. Java
        Skill java = new Skill();
        java.setName("Java Programming");
        java.setCategory("Programming Languages");
        java.setDescription("Master Java, the enterprise standard programming language.");
        java.setEstimatedWeeks(10);
        java.setDifficulty("Beginner");
        java = skillRepository.save(java);

        Topic javaBasics = createTopic(java, "Java Basics & OOP", 1, 300, "Beginner");
        createResource(javaBasics, "Java Tutorial for Beginners (Programming with Mosh)", "YouTube", "VIDEO", "https://www.youtube.com/watch?v=eIrMbAQSU34", true);

        // 7. C Programming
        Skill cLang = new Skill();
        cLang.setName("C Programming");
        cLang.setCategory("Programming Languages");
        cLang.setDescription("Learn the foundational C programming language.");
        cLang.setEstimatedWeeks(6);
        cLang.setDifficulty("Beginner");
        cLang = skillRepository.save(cLang);

        Topic cBasics = createTopic(cLang, "C Fundamentals & Pointers", 1, 240, "Beginner");
        createResource(cBasics, "C Programming Tutorial for Beginners (freeCodeCamp)", "YouTube", "VIDEO", "https://www.youtube.com/watch?v=KJgsSFOSQv0", true);

        // 8. C++
        Skill cpp = new Skill();
        cpp.setName("C++ Programming");
        cpp.setCategory("Programming Languages");
        cpp.setDescription("Learn C++ for high-performance applications and game development.");
        cpp.setEstimatedWeeks(8);
        cpp.setDifficulty("Intermediate");
        cpp = skillRepository.save(cpp);

        Topic cppBasics = createTopic(cpp, "C++ Object Oriented Programming", 1, 300, "Intermediate");
        createResource(cppBasics, "C++ Tutorial for Beginners (freeCodeCamp)", "YouTube", "VIDEO", "https://www.youtube.com/watch?v=vLnPwxZdW4Y", true);

        // 9. JavaScript
        Skill js = new Skill();
        js.setName("JavaScript");
        js.setCategory("Programming Languages");
        js.setDescription("Learn the language of the web: JavaScript.");
        js.setEstimatedWeeks(6);
        js.setDifficulty("Beginner");
        js = skillRepository.save(js);

        Topic jsBasics = createTopic(js, "JS Fundamentals & DOM", 1, 240, "Beginner");
        createResource(jsBasics, "JavaScript Tutorial for Beginners (Programming with Mosh)", "YouTube", "VIDEO", "https://www.youtube.com/watch?v=W6NZfCO5SIk", true);
    }

    private Topic createTopic(Skill skill, String name, int order, int time, String difficulty) {
        Topic topic = new Topic();
        topic.setSkill(skill);
        topic.setName(name);
        topic.setSequenceOrder(order);
        topic.setEstimatedTimeMinutes(time);
        topic.setDifficulty(difficulty);
        return topicRepository.save(topic);
    }

    private Resource createResource(Topic topic, String title, String provider, String type, String url, boolean isPrimary) {
        Resource resource = new Resource();
        resource.setTopic(topic);
        resource.setTitle(title);
        resource.setProvider(provider);
        resource.setType(type);
        resource.setUrl(url);
        resource.setIsPrimary(isPrimary);
        return resourceRepository.save(resource);
    }
}
