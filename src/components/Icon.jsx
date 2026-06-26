import React from 'react';
import { assetPath } from '../utils/constants';

const Icon = React.memo(({ name, className = 'h-5 w-5', alt = '', loading = 'lazy' }) => (
  <img src={assetPath(name)} alt={alt} loading={loading} decoding="async" className={`${className} icon-yellow`}/>
));

Icon.displayName = 'Icon';

export default Icon;
