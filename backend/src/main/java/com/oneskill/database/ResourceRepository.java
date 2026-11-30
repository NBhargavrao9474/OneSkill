package com.oneskill.database;

import com.oneskill.database.Resource;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ResourceRepository extends JpaRepository<Resource, Long> {
    List<Resource> findByTopicId(Long topicId);
    List<Resource> findByTopicIdAndIsPrimaryTrue(Long topicId);
}

