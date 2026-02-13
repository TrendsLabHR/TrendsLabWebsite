import React from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Contact1 = (props) => {
  return (
    <>
      <div
        className={`contact1-thq-contact20-elm thq-section-padding ${props.rootClassName} `}
      ></div>
      <style jsx>
        {`
          .contact1-thq-contact20-elm {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
        `}
      </style>
    </>
  )
}

Contact1.defaultProps = {
  rootClassName: '',
}

Contact1.propTypes = {
  rootClassName: PropTypes.string,
}

export default Contact1
