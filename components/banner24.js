import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner24 = (props) => {
  return (
    <>
      <div className="banner24-container1 thq-section-padding">
        <div className="banner24-thq-max-width-elm thq-section-max-width">
          <div className="banner24-container2">
            <h2 className="banner24-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner24-text5">Company Name</span>
                </Fragment>
              )}
            </h2>
            <h3 className="banner24-text1 thq-heading-3">
              {props.content1 ?? (
                <Fragment>
                  <span className="banner24-text4">
                    Company mission statement
                  </span>
                </Fragment>
              )}
            </h3>
          </div>
          <button type="button" className="banner24-button thq-button-filled">
            <span>
              {props.action1 ?? (
                <Fragment>
                  <span className="banner24-text3">Call to Action</span>
                </Fragment>
              )}
            </span>
          </button>
          <video
            src={props.video1Src}
            loop="true"
            muted="true"
            poster={props.video1Poster}
            autoPlay="true"
            className="banner24-video"
          ></video>
        </div>
      </div>
      <style jsx>
        {`
          .banner24-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .banner24-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner24-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .banner24-thq-title-elm {
            text-align: center;
          }
          .banner24-text1 {
            text-align: center;
          }
          .banner24-button {
            z-index: 100;
          }
          .banner24-video {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            position: absolute;
            object-fit: cover;
          }
          .banner24-text3 {
            display: inline-block;
          }
          .banner24-text4 {
            display: inline-block;
          }
          .banner24-text5 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner24.defaultProps = {
  video1Poster: 'https://play.teleporthq.io/static/svg/videoposter.svg',
  action1: undefined,
  content1: undefined,
  heading1: undefined,
  video1Src: '',
}

Banner24.propTypes = {
  video1Poster: PropTypes.string,
  action1: PropTypes.element,
  content1: PropTypes.element,
  heading1: PropTypes.element,
  video1Src: PropTypes.string,
}

export default Banner24
