package com.oneskill.api;

import com.oneskill.database.Topic;
import com.oneskill.database.Resource;
import com.oneskill.database.PracticeQuestion;
import com.oneskill.database.TopicRepository;
import com.oneskill.database.ResourceRepository;
import com.oneskill.database.PracticeQuestionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/topics")
@CrossOrigin(origins = "*")
public class TopicController {

    private final TopicRepository topicRepository;
    private final ResourceRepository resourceRepository;
    private final PracticeQuestionRepository practiceQuestionRepository;

    public TopicController(TopicRepository topicRepository, ResourceRepository resourceRepository, PracticeQuestionRepository practiceQuestionRepository) {
        this.topicRepository = topicRepository;
        this.resourceRepository = resourceRepository;
        this.practiceQuestionRepository = practiceQuestionRepository;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Topic> getTopicById(@PathVariable Long id) {
        return topicRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/resources")
    public ResponseEntity<List<Resource>> getTopicResources(@PathVariable Long id) {
        if (!topicRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(resourceRepository.findByTopicId(id));
    }

    @GetMapping("/{id}/practice")
    public ResponseEntity<List<PracticeQuestion>> getTopicPractice(@PathVariable Long id) {
        if (!topicRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(practiceQuestionRepository.findByTopicId(id));
    }
}

