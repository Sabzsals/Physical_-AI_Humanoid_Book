import React from 'react';
import Layout from '@theme/Layout';
import LearningObjectives from './LearningObjectives';

export default function ChapterTemplate({title, children, objectives = []}) {
  return (
    <Layout title={title} description={title}>
      <div className="container margin-vert--lg">
        <div className="row">
          <div className="col col--12">
            <header className="postHeader">
              <h1>{title}</h1>
            </header>
            {objectives.length > 0 && (
              <div className="margin-vert--lg">
                <LearningObjectives objectives={objectives} title="Learning Objectives" />
              </div>
            )}
            <article className="markdown">
              {children}
            </article>
          </div>
        </div>
      </div>
    </Layout>
  );
}