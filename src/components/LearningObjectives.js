import React from 'react';
import clsx from 'clsx';
import styles from './LearningObjectives.module.css';

const SectionHeader = ({title}) => {
  return (
    <div className={styles.sectionHeader}>
      <h2>{title}</h2>
    </div>
  );
};

const ObjectiveItem = ({text, completed}) => {
  return (
    <li className={clsx(styles.objectiveItem, {[styles.completed]: completed})}>
      <span className={styles.checkmark}>{completed ? '✓' : '○'}</span>
      <span className={styles.objectiveText}>{text}</span>
    </li>
  );
};

export default function LearningObjectives({objectives, title = "Learning Objectives"}) {
  const [completedObjectives, setCompletedObjectives] = React.useState(
    Array(objectives.length).fill(false)
  );

  const toggleObjective = (index) => {
    const newCompleted = [...completedObjectives];
    newCompleted[index] = !newCompleted[index];
    setCompletedObjectives(newCompleted);
  };

  return (
    <section className={styles.container}>
      <SectionHeader title={title} />
      <ul className={styles.objectiveList}>
        {objectives.map((objective, index) => (
          <ObjectiveItem
            key={index}
            text={objective}
            completed={completedObjectives[index]}
            onClick={() => toggleObjective(index)}
          />
        ))}
      </ul>
    </section>
  );
}