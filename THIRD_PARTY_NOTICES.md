# Third-party notices

IGAH Analytics is built on open-source software. This file lists the third-party components that the
Windows installer (version 1.1.0) contains, with their licences; the Mac version's differences are listed
at the end. Each component's full licence text is included with the component inside the installed
application.

## The application engine

Python 3.11 (Python Software Foundation License) and the following packages, bundled with PyInstaller
(its bootloader is GPL-2.0 with an exception that allows bundling any program):

| Component | Version | Licence | Project |
|---|---|---|---|
| Flask | 3.1.3 | BSD-3-Clause | https://flask.palletsprojects.com/ |
| Jinja2 | 3.1.6 | BSD License | https://jinja.palletsprojects.com/ |
| MarkupSafe | 3.0.4 | BSD-3-Clause | https://markupsafe.palletsprojects.com/ |
| Werkzeug | 3.1.9 | BSD-3-Clause | https://werkzeug.palletsprojects.com/ |
| blinker | 1.9.0 | MIT License | https://blinker.readthedocs.io |
| bottle | 0.13.5 | MIT License | http://bottlepy.org/ |
| catboost | 1.2.10 | Apache License, Version 2.0 | https://catboost.ai |
| cffi | 2.1.1 | MIT-0 | https://cffi.readthedocs.io/ |
| click | 8.5.1 | BSD-3-Clause | https://click.palletsprojects.com/ |
| cloudpickle | 3.1.3 | BSD-3-Clause | https://github.com/cloudpipe/cloudpickle |
| clr_loader | 0.3.1 | see package | https://pythonnet.github.io/clr-loader/ |
| contourpy | 1.3.3 | BSD License | https://github.com/contourpy/contourpy |
| cycler | 0.12.1 | BSD License | https://matplotlib.org/cycler/ |
| defusedxml | 0.7.1 | Python Software Foundation License | https://github.com/tiran/defusedxml |
| et_xmlfile | 2.0.0 | MIT License | https://foss.heptapod.net/openpyxl/et_xmlfile |
| fonttools | 4.69.1 | MIT | http://github.com/fonttools/fonttools |
| formulaic | 1.2.2 | MIT | https://github.com/matthewwardrop/formulaic |
| graphviz | 0.21 | MIT | https://github.com/xflr6/graphviz |
| imbalanced-learn | 0.14.2 | MIT License | https://imbalanced-learn.org/ |
| interface_meta | 2.0.1 | MIT | https://github.com/matthewwardrop/interface_meta |
| itsdangerous | 2.2.0 | BSD License | https://itsdangerous.palletsprojects.com/ |
| joblib | 1.6.0 | BSD-3-Clause | https://joblib.readthedocs.io |
| kiwisolver | 1.5.1 | BSD License | https://github.com/nucleic/kiwi |
| lightgbm | 4.6.0 | MIT License | https://github.com/microsoft/LightGBM |
| lxml | 6.2.1 | BSD-3-Clause | https://lxml.de/ |
| matplotlib | 3.11.2 | Python Software Foundation License | https://matplotlib.org |
| narwhals | 2.31.0 | MIT | https://github.com/narwhals-dev/narwhals |
| numpy | 2.4.6 | BSD-3-Clause AND 0BSD AND MIT AND Zlib AND CC0-1.0 | https://numpy.org |
| odfpy | 1.4.1 | Apache Software License, GNU General Public License (GPL), GNU Library or Lesser General Public License (LGPL) | https://github.com/eea/odfpy |
| openpyxl | 3.1.5 | MIT License | https://openpyxl.readthedocs.io |
| packaging | 26.4 | Apache-2.0 OR BSD-2-Clause | https://packaging.pypa.io/ |
| pandas | 3.1.2 | BSD-3-Clause | https://pandas.pydata.org |
| patsy | 1.0.3 | BSD License | https://github.com/pydata/patsy |
| pillow | 13.0.0 | MIT-CMU | https://pillow.readthedocs.io |
| plotly | 7.2.0 | MIT | https://plotly.com/python/ |
| proxy_tools | 0.1.0 | MIT License | http://github.com/jtushman/proxy_tools |
| pyarrow | 26.0.1 | Apache-2.0 | https://arrow.apache.org/ |
| pycparser | 3.12 | BSD-3-Clause | https://github.com/eliben/pycparser |
| pyparsing | 3.3.3 | MIT | https://pyparsing-docs.readthedocs.io/en/latest/ |
| pyreadstat | 1.3.8 | Apache-2.0 | https://github.com/Roche/pyreadstat |
| python-dateutil | 4.0.0 | BSD-3-Clause | https://github.com/dateutil/dateutil |
| pythonnet | 3.2.1 | MIT | https://pythonnet.github.io/ |
| pywebview | 6.2.1 | BSD License | https://pywebview.flowrl.com/ |
| scikit-learn | 1.9.1 | BSD-3-Clause | https://scikit-learn.org |
| scipy | 1.17.1 | BSD License | https://scipy.org/ |
| six | 1.17.0 | MIT License | https://github.com/benjaminp/six |
| sklearn-compat | 0.1.6 | BSD License | https://sklearn-compat.readthedocs.io/en/ |
| statsmodels | 0.15.0 | BSD-3-Clause | https://www.statsmodels.org |
| threadpoolctl | 3.8.0 | BSD-3-Clause | https://github.com/joblib/threadpoolctl |
| typing_extensions | 4.16.0 | PSF-2.0 | https://typing-extensions.readthedocs.io/ |
| tzdata | 2026.6 | Apache-2.0 | https://github.com/python/tzdata |
| waitress | 3.0.2 | Zope Public License | https://github.com/Pylons/waitress |
| wrapt | 2.5.2 | BSD-2-Clause | https://github.com/GrahamDumpleton/wrapt |
| xgboost-cpu | 3.2.0 | Apache Software License | https://xgboost.readthedocs.io/en/stable/ |
| xlrd | 2.0.2 | BSD License | http://www.python-excel.org/ |

## IGAH Python (the Python used by notebooks and scripts)

Python 3.13 from the python-build-standalone project (Python Software Foundation License; the licences of
the libraries it includes are in the `runtime\python` folder of the installation), the uv package manager
(MIT or Apache-2.0), and these packages, installed from the bundled wheels:

| Component | Version | Licence | Project |
|---|---|---|---|
| annotated-types | 0.8.0 | MIT | https://github.com/annotated-types/annotated-types |
| asttokens | 3.0.2 | Apache 2.0 | https://github.com/gristlabs/asttokens |
| attrs | 26.1.0 | MIT | https://www.attrs.org/ |
| catboost | 1.2.10 | Apache License, Version 2.0 | https://catboost.ai |
| certifi | 2026.11.20 | Mozilla Public License 2.0 (MPL 2.0) | https://github.com/certifi/python-certifi |
| charset-normalizer | 3.5.3 | MIT | https://charset-normalizer.readthedocs.io/ |
| cloudpickle | 3.1.3 | BSD-3-Clause | https://github.com/cloudpipe/cloudpickle |
| colorama | 0.4.6 | BSD License | https://github.com/tartley/colorama |
| comm | 0.2.3 | BSD License | https://github.com/ipython/comm |
| contourpy | 1.4.0 | BSD-3-Clause | https://github.com/contourpy/contourpy |
| cycler | 0.12.1 | BSD License | https://matplotlib.org/cycler/ |
| dacite | 1.9.3 | MIT License | https://github.com/konradhalas/dacite |
| debugpy | 1.8.22 | MIT License | https://aka.ms/debugpy |
| et_xmlfile | 2.0.0 | MIT License | https://foss.heptapod.net/openpyxl/et_xmlfile |
| executing | 2.3.0 | MIT License | https://github.com/alexmojaki/executing |
| fg-data-profiling | 4.20.0 | MIT License | https://ydata.ai |
| filetype | 1.2.0 | MIT License | https://github.com/h2non/filetype.py |
| fonttools | 4.69.1 | MIT | http://github.com/fonttools/fonttools |
| formulaic | 1.2.2 | MIT | https://github.com/matthewwardrop/formulaic |
| graphviz | 0.21 | MIT | https://github.com/xflr6/graphviz |
| idna | 3.22 | BSD-3-Clause | https://github.com/kjd/idna |
| ImageHash | 4.3.2 | 2-clause BSD License | https://github.com/JohannesBuchner/imagehash |
| imbalanced-learn | 0.14.2 | MIT License | https://imbalanced-learn.org/ |
| importlib_resources | 7.1.0 | Apache-2.0 | https://github.com/python/importlib_resources |
| interface_meta | 2.0.1 | MIT | https://github.com/matthewwardrop/interface_meta |
| ipykernel | 7.4.0 | BSD-3-Clause | https://ipython.org |
| ipython | 9.19.1 | BSD-3-Clause | https://ipython.org |
| ipython_pygments_lexers | 1.2.0 | BSD-3-Clause | https://github.com/ipython/ipython-pygments-lexers |
| ipywidgets | 8.1.9 | BSD License | http://jupyter.org |
| jedi | 0.20.2 | MIT License | https://github.com/davidhalter/jedi |
| Jinja2 | 3.1.6 | BSD License | https://jinja.palletsprojects.com/ |
| joblib | 1.6.0 | BSD-3-Clause | https://joblib.readthedocs.io |
| jupyter_client | 8.10.0 | BSD License | https://jupyter.org |
| jupyter_core | 5.9.1 | BSD-3-Clause | https://jupyter.org |
| jupyterlab_widgets | 3.0.17 | BSD License | https://github.com/jupyter-widgets/ipywidgets |
| kiwisolver | 1.5.1 | BSD License | https://github.com/nucleic/kiwi |
| lightgbm | 4.6.0 | MIT License | https://github.com/microsoft/LightGBM |
| llvmlite | 0.45.1 | BSD | http://llvmlite.readthedocs.io |
| MarkupSafe | 3.0.4 | BSD-3-Clause | https://markupsafe.palletsprojects.com/ |
| matplotlib | 3.10.0 | Python Software Foundation License | https://matplotlib.org |
| matplotlib-inline | 0.2.2 | BSD-3-Clause | https://github.com/ipython/matplotlib-inline |
| minify_html | 0.18.1 | MIT | https://github.com/wilsonzlin/minify-html |
| missingno | 0.5.2 | MIT License | https://github.com/ResidentMario/missingno |
| multimethod | 1.12 | Apache Software License | https://github.com/coady/multimethod |
| narwhals | 2.31.0 | MIT | https://github.com/narwhals-dev/narwhals |
| nest-asyncio2 | 1.7.4 | BSD License | https://github.com/Chaoses-Ib/nest-asyncio2 |
| networkx | 3.7 | BSD-3-Clause | https://networkx.org/ |
| numba | 0.62.1 | BSD License | https://numba.pydata.org |
| numpy | 2.3.5 | BSD License | https://numpy.org |
| openpyxl | 3.1.5 | MIT License | https://openpyxl.readthedocs.io |
| packaging | 26.4 | Apache-2.0 OR BSD-2-Clause | https://packaging.pypa.io/ |
| pandas | 2.3.3 | BSD License | https://pandas.pydata.org |
| parso | 0.8.8 | MIT License | https://github.com/davidhalter/parso |
| patsy | 1.0.3 | BSD License | https://github.com/pydata/patsy |
| phik | 0.12.5 | MIT License |  |
| pillow | 13.0.0 | MIT-CMU | https://pillow.readthedocs.io |
| pip | 26.3.1 | MIT | https://pip.pypa.io |
| platformdirs | 4.14.10 | MIT | https://platformdirs.readthedocs.io |
| plotly | 7.2.0 | MIT | https://plotly.com/python/ |
| prompt_toolkit | 3.0.53 | BSD License | https://github.com/prompt-toolkit/python-prompt-toolkit |
| psutil | 7.2.2 | BSD-3-Clause | https://github.com/giampaolo/psutil |
| pure_eval | 0.2.4 | MIT License | http://github.com/alexmojaki/pure_eval |
| puremagic | 2.3.0 | MIT | https://github.com/cdgriffith/puremagic |
| pyarrow | 26.0.1 | Apache-2.0 | https://arrow.apache.org/ |
| pydantic | 2.14.4 | MIT | https://github.com/pydantic/pydantic |
| pydantic_core | 2.50.5 | MIT | https://github.com/pydantic/pydantic |
| Pygments | 2.21.0 | BSD-2-Clause | https://pygments.org |
| pyparsing | 3.3.3 | MIT | https://pyparsing-docs.readthedocs.io/en/latest/ |
| python-dateutil | 4.0.0 | BSD-3-Clause | https://github.com/dateutil/dateutil |
| pytz | 2026.6 | MIT License | http://pythonhosted.org/pytz |
| PyWavelets | 1.10.0 | MIT AND BSD-3-Clause | https://github.com/PyWavelets/pywt |
| PyYAML | 6.0.4 | MIT License | https://pyyaml.org/ |
| pyzmq | 27.3.0 | BSD-3-Clause | https://pyzmq.readthedocs.org |
| requests | 2.34.2 | Apache Software License | https://requests.readthedocs.io |
| scikit-learn | 1.10.0 | BSD-3-Clause | https://scikit-learn.org |
| scipy | 1.16.3 | BSD License | https://scipy.org/ |
| seaborn | 0.13.2 | BSD License | https://github.com/mwaskom/seaborn |
| setuptools | 80.10.2 | MIT | https://github.com/pypa/setuptools |
| shap | 0.54.1 | MIT License | http://github.com/shap/shap |
| shapely | 2.2.0 | BSD-3-Clause | https://shapely.readthedocs.io/ |
| six | 1.17.0 | MIT License | https://github.com/benjaminp/six |
| sklearn-compat | 0.1.7 | BSD License | https://sklearn-compat.readthedocs.io/en/ |
| slicer | 0.0.8 | MIT License | https://github.com/interpretml/slicer |
| stack-data | 0.6.3 | MIT License | http://github.com/alexmojaki/stack_data |
| statsmodels | 0.15.0 | BSD-3-Clause | https://www.statsmodels.org |
| sweetviz | 2.3.3 | MIT | https://github.com/fbdesignpro/sweetviz |
| threadpoolctl | 3.8.0 | BSD-3-Clause | https://github.com/joblib/threadpoolctl |
| tornado | 6.6.2 | Apache Software License | http://www.tornadoweb.org/ |
| tqdm | 4.70.1 | MPL-2.0 AND MIT | https://tqdm.github.io |
| traitlets | 5.16.1 | BSD License | https://github.com/ipython/traitlets |
| typeguard | 4.7.0 | MIT | https://typeguard.readthedocs.io/en/latest/ |
| typing_extensions | 4.16.0 | PSF-2.0 | https://typing-extensions.readthedocs.io/ |
| typing-inspection | 0.4.5 | MIT | https://github.com/pydantic/typing-inspection |
| tzdata | 2026.6 | Apache-2.0 | https://github.com/python/tzdata |
| urllib3 | 2.8.0 | MIT | https://urllib3.readthedocs.io |
| visions | 0.8.1 | BSD License | https://github.com/dylan-profiler/visions |
| wcwidth | 0.9.6 | MIT License | https://github.com/jquast/wcwidth |
| widgetsnbextension | 4.0.16 | BSD License | http://jupyter.org |
| wordcloud | 1.9.6 | MIT | https://github.com/amueller/word_cloud |
| wrapt | 2.5.2 | BSD-2-Clause | https://github.com/GrahamDumpleton/wrapt |
| xgboost-cpu | 3.4.1 | Apache-2.0 | https://xgboost.readthedocs.io/en/stable/ |
| ydata-profiling | 4.18.4 | MIT License | https://ydata.ai |
| yellowbrick | 1.5 | Apache Software License | http://scikit-yb.org/ |

## The interface

- Plotly.js (MIT) for interactive charts.

## The Mac version

The Mac disk image (version 1.1.0, for Apple silicon) contains the same components, built for macOS, with
these differences:

- **xgboost** instead of **xgboost-cpu**: the same library, whose macOS build has no GPU code anyway.
- **PyObjC** (MIT License, https://github.com/ronaldoussoren/pyobjc), with which pywebview shows the app
  window, instead of pythonnet and clr_loader, which do that on Windows.
- **The LLVM OpenMP runtime** (libomp; Apache License 2.0 with LLVM Exceptions, https://openmp.llvm.org/):
  the copy that ships with scikit-learn, which LightGBM and XGBoost use as well.
