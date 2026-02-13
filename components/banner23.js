import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner23 = (props) => {
  return (
    <>
      <div className="banner23-container1 thq-section-padding">
        <div className="banner23-thq-max-width-elm thq-section-max-width">
          <div className="banner23-container2">
            <h2 className="banner23-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner23-text">Prop Content</span>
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
            className="banner23-video"
          ></video>
        </div>
      </div>
      <style jsx>
        {`
          .banner23-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .banner23-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner23-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .banner23-thq-title-elm {
            text-align: center;
            backdrop-filter: blur(0px);
          }
          .banner23-video {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            position: absolute;
            object-fit: cover;
            backdrop-filter: blur(10px);
          }
          .banner23-text {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner23.defaultProps = {
  video1Src: '',
  video1Poster: 'https://play.teleporthq.io/static/svg/videoposter.svg',
  heading1: undefined,
}

Banner23.propTypes = {
  video1Src: PropTypes.string,
  video1Poster: PropTypes.string,
  heading1: PropTypes.element,
}

export default Banner23
