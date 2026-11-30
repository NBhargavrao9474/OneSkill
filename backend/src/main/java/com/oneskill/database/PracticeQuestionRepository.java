package com.oneskill.database;

import com.oneskill.database.PracticeQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PracticeQuestionRepository extends JpaRepository<PracticeQuestion, Long> {
    List<PracticeQuestion> findByTopicId(Long topicId);
}

