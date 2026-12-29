// oxlint-disable-next-line no-restricted-imports -- the articles come from a network request, which HTML and CSS can't make.
import { useEffect, useState } from 'react';
import { loadArticles, SUBSTACK_URL, type Article } from './articles';
import Keys from './Keys';
import * as styles from './Writing.module.css';

const INTRO =
  'I occasionally write about my experience working in tech and how my athlete-mindset still impacts my life today.';

function ArticlePreview({ article }: { article: Article }) {
  return (
    <li className={styles.article}>
      {article.image && (
        <div className={styles['image-key']}>
          <img className={styles.image} src={article.image} alt="" loading="lazy" />
        </div>
      )}
      <div className={styles.text}>
        <h2 className={styles.title}>
          <a className={styles['title-link']} href={article.url}>
            {article.title}
          </a>
        </h2>
        <p className={styles.date}>{article.date}</p>
        <p>{article.summary}</p>
      </div>
    </li>
  );
}

export default function Writing() {
  const [articles, setArticles] = useState<Article[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let open = true;
    loadArticles().then(
      (loaded) => open && setArticles(loaded),
      () => open && setFailed(true),
    );
    return () => {
      open = false;
    };
  }, []);

  return (
    <main className={styles.page}>
      <div className={styles.intro}>
        <Keys text="Writing" />
        <p>
          {INTRO}{' '}
          <a className={styles.link} href={`${SUBSTACK_URL}subscribe`}>
            Subscribe!
          </a>
        </p>
      </div>
      {!articles && !failed && <p role="status">Loading articles…</p>}
      {(failed || articles?.length === 0) && (
        <p>
          <a className={styles.link} href={SUBSTACK_URL}>
            Read my articles on Substack
          </a>
        </p>
      )}
      {articles && articles.length > 0 && (
        <ul className={styles.articles}>
          {articles.map((article) => (
            <ArticlePreview key={article.url} article={article} />
          ))}
        </ul>
      )}
    </main>
  );
}
