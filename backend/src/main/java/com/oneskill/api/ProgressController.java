package com.oneskill.api;

import com.oneskill.database.Topic;
import com.oneskill.database.User;
import com.oneskill.database.UserProgress;
import com.oneskill.database.TopicRepository;
import com.oneskill.database.UserProgressRepository;
import com.oneskill.database.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "*")
public class ProgressController {

    private final UserProgressRepository userProgressRepository;
    private final UserRepository userRepository;
    private final TopicRepository topicRepository;

    public ProgressController(UserProgressRepository userProgressRepository, UserRepository userRepository, TopicRepository topicRepository) {
        this.userProgressRepository = userProgressRepository;
        this.userRepository = userRepository;
        this.topicRepository = topicRepository;
    }

    @GetMapping("/{userId}/skill/{skillId}")
    public ResponseEntity<List<Long>> getCompletedTopicIds(@PathVariable Long userId, @PathVariable Long skillId) {
        List<UserProgress> progressList = userProgressRepository.findByUserIdAndTopicSkillId(userId, skillId);
        List<Long> completedIds = progressList.stream()
                .filter(p -> "COMPLETED".equals(p.getStatus()))
                .map(p -> p.getTopic().getId())
                .collect(Collectors.toList());
        return ResponseEntity.ok(completedIds);
    }

    @PostMapping("/{userId}/topic/{topicId}")
    public ResponseEntity<?> markTopicComplete(@PathVariable Long userId, @PathVariable Long topicId) {
        Optional<User> userOpt = userRepository.findById(userId);
        Optional<Topic> topicOpt = topicRepository.findById(topicId);

        if (userOpt.isEmpty() || topicOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User or Topic not found"));
        }

        Optional<UserProgress> existing = userProgressRepository.findByUserIdAndTopicId(userId, topicId);
        if (existing.isPresent()) {
            UserProgress progress = existing.get();
            progress.setStatus("COMPLETED");
            userProgressRepository.save(progress);
        } else {
            UserProgress progress = new UserProgress();
            progress.setUser(userOpt.get());
            progress.setTopic(topicOpt.get());
            progress.setStatus("COMPLETED");
            userProgressRepository.save(progress);
        }

        return ResponseEntity.ok(Map.of("status", "success", "message", "Topic marked as complete"));
    }
}
