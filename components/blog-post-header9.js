import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const BlogPostHeader9 = (props) => {
  return (
    <>
      <div
        className={`blog-post-header9-thq-blog-post-header3-elm thq-section-padding ${props.rootClassName} `}
      >
        <div className="blog-post-header9-thq-max-width-elm thq-section-max-width">
          <span className="blog-post-header9-thq-date-elm thq-body-small">
            {props.date ?? (
              <Fragment>
                <span className="blog-post-header9-text2">23 March 2024</span>
              </Fragment>
            )}
          </span>
          <div className="blog-post-header9-thq-content-elm1 thq-card thq-flex-column">
            <h1 className="thq-heading-1 blog-post-header9-thq-text-elm">
              {props.blogPostTitle ?? (
                <Fragment>
                  <span className="blog-post-header9-text3">
                    Awesome Blog Header
                  </span>
                </Fragment>
              )}
            </h1>
            <div className="thq-divider-horizontal"></div>
            <span className="blog-post-header9-text1 thq-body-small">
              {props.articleBody ?? (
                <Fragment>
                  <span className="blog-post-header9-text4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </span>
                </Fragment>
              )}
            </span>
            <button
              type="button"
              className="blog-post-header9-button thq-button-flat"
            >
              <a
                href="https://www.science.org/doi/10.1126/sciadv.adt8104"
                target="_blank"
                rel="noreferrer noopener"
                className="blog-post-header9-link thq-body-small"
              >
                Read more
              </a>
              <svg viewBox="0 0 1024 1024" className="thq-icon-small">
                <path d="M426 256l256 256-256 256-60-60 196-196-196-196z"></path>
              </svg>
            </button>
            <div className="blog-post-header9-thq-content-elm2"></div>
          </div>
        </div>
        <div className="blog-post-header9-thq-author-elm"></div>
      </div>
      <style jsx>
        {`
          .blog-post-header9-thq-blog-post-header3-elm {
            height: 470px;
            display: flex;
            position: relative;
            align-items: center;
            padding-top: 28px;
          }
          .blog-post-header9-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .blog-post-header9-thq-date-elm {
            font-size: 24px;
            font-style: italic;
            text-align: center;
            font-weight: 200;
          }
          .blog-post-header9-thq-content-elm1 {
            height: 434px;
          }
          .blog-post-header9-text1 {
            align-self: center;
            text-align: justify;
          }
          .blog-post-header9-button {
            display: flex;
            align-self: center;
            flex-direction: row;
          }
          .blog-post-header9-link {
            font-size: 24px;
            text-decoration: none;
          }
          .blog-post-header9-thq-content-elm2 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .blog-post-header9-thq-author-elm {
            gap: var(--dl-layout-space-halfunit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .blog-post-header9-text2 {
            display: inline-block;
          }
          .blog-post-header9-text3 {
            display: inline-block;
          }
          .blog-post-header9-text4 {
            display: inline-block;
          }
          @media (max-width: 479px) {
            .blog-post-header9-thq-text-elm {
              text-align: center;
            }
          }
        `}
      </style>
    </>
  )
}

BlogPostHeader9.defaultProps = {
  rootClassName: '',
  date: undefined,
  blogPostTitle: undefined,
  articleBody: undefined,
}

BlogPostHeader9.propTypes = {
  rootClassName: PropTypes.string,
  date: PropTypes.element,
  blogPostTitle: PropTypes.element,
  articleBody: PropTypes.element,
}

export default BlogPostHeader9
