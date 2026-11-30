package com.oneskill.database;

import com.oneskill.database.UserProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserProgressRepository extends JpaRepository<UserProgress, Long> {
    List<UserProgress> findByUserIdAndTopicSkillId(Long userId, Long skillId);
    Optional<UserProgress> findByUserIdAndTopicId(Long userId, Long topicId);
}

