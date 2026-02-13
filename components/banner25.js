import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner25 = (props) => {
  return (
    <>
      <div className="banner25-container1 thq-section-padding">
        <div className="banner25-thq-max-width-elm thq-section-max-width">
          <div className="banner25-container2">
            <h2 className="banner25-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner25-text">Company Name</span>
                </Fragment>
              )}
            </h2>
          </div>
          <video
            src={props.video1Src}
            loop="true"
            muted="true"
            poster={props.video1Poster}
            autoPlay="true"
            className="banner25-video"
          ></video>
        </div>
      </div>
      <style jsx>
        {`
          .banner25-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .banner25-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner25-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .banner25-thq-title-elm {
            text-align: center;
          }
          .banner25-video {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            position: absolute;
            object-fit: cover;
          }
          .banner25-text {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner25.defaultProps = {
  video1Src: '',
  video1Poster: 'https://play.teleporthq.io/static/svg/videoposter.svg',
  heading1: undefined,
}

Banner25.propTypes = {
  video1Src: PropTypes.string,
  video1Poster: PropTypes.string,
  heading1: PropTypes.element,
}

export default Banner25
