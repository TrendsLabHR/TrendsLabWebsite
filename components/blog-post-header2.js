import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const BlogPostHeader2 = (props) => {
  return (
    <>
      <div
        className={`blog-post-header2-thq-blog-post-header3-elm thq-section-padding ${props.rootClassName} `}
      >
        <div className="blog-post-header2-thq-max-width-elm thq-section-max-width">
          <div className="blog-post-header2-thq-section-title-elm thq-flex-column">
            <div className="blog-post-header2-thq-title-elm thq-flex-column">
              <div className="blog-post-header2-thq-content-elm1"></div>
              <div className="blog-post-header2-thq-content-elm2">
                <h1 className="blog-post-header2-thq-text-elm1 thq-heading-1">
                  {props.blogPostTitle ?? (
                    <Fragment>
                      <span className="blog-post-header2-text7">
                        PMADS Project
                      </span>
                    </Fragment>
                  )}
                </h1>
                <div className="blog-post-header2-thq-content-elm3">
                  <div className="blog-post-header2-thq-author-elm">
                    <span className="blog-post-header2-thq-text-elm2 thq-body-small">
                      <span className="blog-post-header2-text1">
                        The primary purpose of this study is to understand risk
                        factors and mechanisms for underlying the potential
                        development of perinatal mood and anxiety disorders
                        (PMADS) and related symptoms.
                      </span>
                      <br className="blog-post-header2-text2"></br>
                      <br></br>
                    </span>
                  </div>
                  <div className="blog-post-header2-thq-time-elm">
                    <span className="blog-post-header2-thq-text-elm3 thq-body-small">
                      <span>
                        Click
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <span className="blog-post-header2-text5">Here</span>
                      <span>
                        {' '}
                        to Complete the Screening Form                          
                                                                             
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="blog-post-header2-container">
            <img
              alt={props.imageAlt}
              src={props.imageSrc}
              className="blog-post-header2-image"
            />
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .blog-post-header2-thq-blog-post-header3-elm {
            height: 970px;
            display: flex;
            position: relative;
            align-items: center;
            background-color: var(--color-surface);
          }
          .blog-post-header2-thq-max-width-elm {
            gap: var(--dl-layout-space-fiveunits);
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
          }
          .blog-post-header2-thq-section-title-elm {
            width: 537px;
            align-items: flex-start;
            padding-right: 35px;
          }
          .blog-post-header2-thq-title-elm {
            align-items: flex-start;
          }
          .blog-post-header2-thq-content-elm1 {
            gap: var(--dl-layout-space-halfunit);
            border: 2px dashed rgba(120, 120, 120, 0.4);
            display: flex;
            align-items: center;
          }
          .blog-post-header2-thq-content-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .blog-post-header2-thq-text-elm1 {
            text-align: center;
          }
          .blog-post-header2-thq-content-elm3 {
            width: 483px;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .blog-post-header2-thq-author-elm {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
          }
          .blog-post-header2-thq-text-elm2 {
            font-size: 24px;
          }
          .blog-post-header2-text1 {
            color: var(--color-on-surface-secondary);
            font-weight: 700;
          }
          .blog-post-header2-text2 {
            color: var(--color-on-surface-secondary);
            font-weight: 700;
          }
          .blog-post-header2-thq-time-elm {
            gap: 8px;
            display: flex;
            align-items: center;
          }
          .blog-post-header2-thq-text-elm3 {
            color: var(--color-on-surface-secondary);
            font-size: 24px;
          }
          .blog-post-header2-text5 {
            font-weight: 700;
            text-decoration: underline;
          }
          .blog-post-header2-container {
            flex: 1;
            height: 560px;
            display: flex;
            align-self: center;
            align-items: center;
            justify-content: center;
          }
          .blog-post-header2-image {
            width: 608px;
            height: 791px;
            object-fit: cover;
          }
          .blog-post-header2-text7 {
            display: inline-block;
          }
          .blog-post-header2root-class-name {
            backdrop-filter: blur(0px);
            background-color: var(--color-on-accent);
          }
          @media (max-width: 767px) {
            .blog-post-header2-thq-max-width-elm {
              flex-direction: column;
            }
            .blog-post-header2-thq-section-title-elm {
              align-items: center;
            }
            .blog-post-header2-thq-title-elm {
              align-items: center;
            }
            .blog-post-header2-thq-content-elm2 {
              align-items: center;
            }
            .blog-post-header2-thq-content-elm3 {
              align-items: center;
            }
            .blog-post-header2-container {
              width: 100%;
            }
          }
          @media (max-width: 479px) {
            .blog-post-header2-thq-max-width-elm {
              gap: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

BlogPostHeader2.defaultProps = {
  blogPostTitle: undefined,
  imageSrc:
    '/screenshot%202026-01-12%20at%205.10.56%C3%A2%C2%80%C2%AFpm-700w.jpeg',
  imageAlt: 'image',
  rootClassName: '',
}

BlogPostHeader2.propTypes = {
  blogPostTitle: PropTypes.element,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  rootClassName: PropTypes.string,
}

export default BlogPostHeader2
