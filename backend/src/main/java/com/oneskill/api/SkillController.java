package com.oneskill.api;

import com.oneskill.database.Skill;
import com.oneskill.database.Topic;
import com.oneskill.database.SkillRepository;
import com.oneskill.database.TopicRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin(origins = "*") // Allow React frontend to connect
public class SkillController {

    private final SkillRepository skillRepository;
    private final TopicRepository topicRepository;

    public SkillController(SkillRepository skillRepository, TopicRepository topicRepository) {
        this.skillRepository = skillRepository;
        this.topicRepository = topicRepository;
    }

    @GetMapping
    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    @GetMapping("/search")
    public List<Skill> searchSkills(@RequestParam String query) {
        return skillRepository.findByNameContainingIgnoreCase(query);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Skill> getSkillById(@PathVariable Long id) {
        return skillRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/roadmap")
    public ResponseEntity<List<Topic>> getSkillRoadmap(@PathVariable Long id) {
        if (!skillRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        List<Topic> topics = topicRepository.findBySkillIdOrderBySequenceOrderAsc(id);
        return ResponseEntity.ok(topics);
    }
}

