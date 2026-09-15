export declare const resolvedConfigData: {
    readonly en: {
        readonly tsDoc: {
            readonly src: {
                readonly comvar: {
                    readonly items: {
                        readonly CODE_SUPPOSED_TO_BE_STRING_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CODE_SUPPOSED_TO_BE_STRING_STATUS";
                            readonly value: "\"`code` is supposed to be a string.\"";
                        };
                        readonly ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS";
                            readonly value: "\"`absolutePath` is supposed to be a string.\"";
                        };
                        readonly ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS";
                            readonly value: "\"`absolutePath` is supposed to be absolute.\"";
                        };
                        readonly ABSOLUTE_PATH_COULDNT_BE_READ_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_COULDNT_BE_READ_STATUS";
                            readonly value: "\"Absolute file path could not be read.\"";
                        };
                        readonly JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS";
                            readonly value: "\"JS/TS/JSX/TSX source code could not be parsed.\"";
                        };
                    };
                };
                readonly lib: {
                    readonly consts: {
                        readonly parser: {
                            readonly public: {
                                readonly typeScriptAndJSXCompatible: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#PARSER#PUBLIC#TYPESCRIPTANDJSXCOMPATIBLE";
                                    readonly value: "`languageOptions` object for instances of the `ESLint` and `Linter` classes enabling the linting of TypeScript and JSX (React) files.";
                                };
                                readonly noInlineConfig: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#PARSER#PUBLIC#NOINLINECONFIG";
                                    readonly value: "`linterOptions` object for instances of the `ESLint` and `Linter` classes disabling ESLint inline configs when using ESLint programmatically.";
                                };
                            };
                        };
                    };
                    readonly defs: {
                        readonly utils: {
                            readonly public: {
                                readonly getSourceCodeFromCode: {
                                    readonly key: "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#GETSOURCECODEFROMCODE";
                                    readonly value: "Gets the ESLint-generated `SourceCode` object of a file from its code as text.";
                                };
                                readonly getSourceCodeFromPath: {
                                    readonly key: "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#GETSOURCECODEFROMPATH";
                                    readonly value: "Gets the ESLint-generated `SourceCode` object of a file from its absolute path.";
                                };
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly public: {
                                readonly code: {
                                    readonly key: "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CODE";
                                    readonly value: "The code as text of the file at hand.";
                                };
                                readonly absolutePath: {
                                    readonly key: "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ABSOLUTEPATH";
                                    readonly value: "The absolute path of the file at hand.";
                                };
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly public: {
                                readonly getSourceCodeFromCode: {
                                    readonly key: "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#GETSOURCECODEFROMCODE";
                                    readonly value: "The ESLint-generated `SourceCode` object of a file, from which the AST (`sourceCode.ast`) and all comments (`sourceCode.getAllComments()`) can be extracted, inside a `{success: true}` object at its `sourceCode` key. In case of an error, a `{success: false}` object is returned instead.";
                                };
                                readonly getSourceCodeFromPath: {
                                    readonly key: "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#GETSOURCECODEFROMPATH";
                                    readonly value: "The ESLint-generated `SourceCode` object of a file, from which the AST (`sourceCode.ast`) and all comments (`sourceCode.getAllComments()`) can be extracted, inside a `{success: true}` object at its `sourceCode` key. In case of an error, a `{success: false}` object is returned instead.";
                                };
                            };
                        };
                    };
                };
                readonly tests: {
                    readonly defs: {
                        readonly utils: {
                            readonly assertFailureWithMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTFAILUREWITHMESSAGE";
                                readonly value: "Asserts that `getSourceCodeFromCode` or `getSourceCodeFromPath` fails when it should.";
                            };
                            readonly assertSuccess: {
                                readonly key: "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTSUCCESS";
                                readonly value: "Asserts that `getSourceCodeFromCode` or `getSourceCodeFromPath` succeeds when it should.";
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly getSourceCodeResults: {
                                readonly key: "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#GETSOURCECODERESULTS";
                                readonly value: "The results of the `getSourceCodeFromCode` or `getSourceCodeFromPath` instance called in the test, whose success or failure is evaluated via its `success` key's boolean value.";
                            };
                            readonly expectedMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#EXPECTEDMESSAGE";
                                readonly value: "The expected message of the error that should be encountered during failure, from which the status can be inferred.";
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly assertFailureWithMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTFAILUREWITHMESSAGE";
                                readonly value: "Void.";
                            };
                            readonly assertSuccess: {
                                readonly key: "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTSUCCESS";
                                readonly value: "Void.";
                            };
                        };
                    };
                };
            };
        };
        readonly templateFunctions: {
            readonly atHand: {
                readonly code: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#ATHAND#CODE";
                    readonly value: "The code as text of the file at hand.";
                };
                readonly absolutePath: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#ATHAND#ABSOLUTEPATH";
                    readonly value: "The absolute path of the file at hand.";
                };
            };
            readonly parserObjects: {
                readonly typeScriptAndJSXCompatible: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#PARSEROBJECTS#TYPESCRIPTANDJSXCOMPATIBLE";
                    readonly value: "`languageOptions` object for instances of the `ESLint` and `Linter` classes enabling the linting of TypeScript and JSX (React) files.";
                };
                readonly noInlineConfig: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#PARSEROBJECTS#NOINLINECONFIG";
                    readonly value: "`linterOptions` object for instances of the `ESLint` and `Linter` classes disabling ESLint inline configs when using ESLint programmatically.";
                };
            };
            readonly defGetSourceCodeFrom: {
                readonly code: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DEFGETSOURCECODEFROM#CODE";
                    readonly value: "Gets the ESLint-generated `SourceCode` object of a file from its code as text.";
                };
                readonly path: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DEFGETSOURCECODEFROM#PATH";
                    readonly value: "Gets the ESLint-generated `SourceCode` object of a file from its absolute path.";
                };
            };
            readonly defAssert: {
                readonly failure: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DEFASSERT#FAILURE";
                    readonly value: "Asserts that `getSourceCodeFromCode` or `getSourceCodeFromPath` fails when it should.";
                };
                readonly success: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DEFASSERT#SUCCESS";
                    readonly value: "Asserts that `getSourceCodeFromCode` or `getSourceCodeFromPath` succeeds when it should.";
                };
            };
            readonly libraryStatuses: {
                readonly getSourceCodeFromCodeErrorA: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#LIBRARYSTATUSES#GETSOURCECODEFROMCODEERRORA";
                    readonly value: "GETSOURCECODEFROMCODE_ERROR_A";
                };
                readonly getSourceCodeFromCodeErrorB: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#LIBRARYSTATUSES#GETSOURCECODEFROMCODEERRORB";
                    readonly value: "GETSOURCECODEFROMCODE_ERROR_B";
                };
                readonly getSourceCodeFromPathErrorA: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#LIBRARYSTATUSES#GETSOURCECODEFROMPATHERRORA";
                    readonly value: "GETSOURCECODEFROMPATH_ERROR_A";
                };
                readonly getSourceCodeFromPathErrorB: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#LIBRARYSTATUSES#GETSOURCECODEFROMPATHERRORB";
                    readonly value: "GETSOURCECODEFROMPATH_ERROR_B";
                };
            };
        };
        readonly composedVariablesExclusives: {
            readonly words: {};
            readonly phrases: {};
            readonly runtimeVariables: {
                readonly errors: {
                    readonly messages: {
                        readonly codeSupposedToBeString: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#MESSAGES#CODESUPPOSEDTOBESTRING";
                            readonly value: "`code` is supposed to be a string.";
                        };
                        readonly absolutePathSupposedToBeString: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#MESSAGES#ABSOLUTEPATHSUPPOSEDTOBESTRING";
                            readonly value: "`absolutePath` is supposed to be a string.";
                        };
                        readonly absolutePathSupposedToBeAbsolute: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#MESSAGES#ABSOLUTEPATHSUPPOSEDTOBEABSOLUTE";
                            readonly value: "`absolutePath` is supposed to be absolute.";
                        };
                        readonly absolutePathCouldntBeRead: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#MESSAGES#ABSOLUTEPATHCOULDNTBEREAD";
                            readonly value: "Absolute file path could not be read.";
                        };
                        readonly jsTsJsxTsxCouldntBeParsed: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#MESSAGES#JSTSJSXTSXCOULDNTBEPARSED";
                            readonly value: "JS/TS/JSX/TSX source code could not be parsed.";
                        };
                    };
                    readonly statuses: {
                        readonly codeSupposedToBeString: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#CODESUPPOSEDTOBESTRING";
                            readonly value: "CODE_NOT_STRING";
                        };
                        readonly absolutePathSupposedToBeString: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#ABSOLUTEPATHSUPPOSEDTOBESTRING";
                            readonly value: "ABSOLUTE_PATH_NOT_STRING";
                        };
                        readonly absolutePathSupposedToBeAbsolute: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#ABSOLUTEPATHSUPPOSEDTOBEABSOLUTE";
                            readonly value: "ABSOLUTE_PATH_NOT_ABSOLUTE";
                        };
                        readonly absolutePathCouldntBeRead: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#ABSOLUTEPATHCOULDNTBEREAD";
                            readonly value: "ABSOLUTE_PATH_NOT_FOUND";
                        };
                        readonly jsTsJsxTsxCouldntBeParsed: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#JSTSJSXTSXCOULDNTBEPARSED";
                            readonly value: "SOURCE_CODE_FATAL_SYNTAX";
                        };
                        readonly library: {
                            readonly getSourceCodeFromCodeErrorA: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMCODEERRORA";
                                readonly value: "GETSOURCECODEFROMCODE_ERROR_A";
                            };
                            readonly getSourceCodeFromCodeErrorB: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMCODEERRORB";
                                readonly value: "GETSOURCECODEFROMCODE_ERROR_B";
                            };
                            readonly getSourceCodeFromPathErrorA: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMPATHERRORA";
                                readonly value: "GETSOURCECODEFROMPATH_ERROR_A";
                            };
                            readonly getSourceCodeFromPathErrorB: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMPATHERRORB";
                                readonly value: "GETSOURCECODEFROMPATH_ERROR_B";
                            };
                        };
                    };
                };
                readonly miscellaneous: {
                    readonly javascript: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#JAVASCRIPT";
                        readonly value: "JavaScript";
                    };
                    readonly typescript: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#TYPESCRIPT";
                        readonly value: "TypeScript";
                    };
                };
                readonly identifiers: {
                    readonly objects: {
                        readonly typeScriptAndJSXCompatible: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#OBJECTS#TYPESCRIPTANDJSXCOMPATIBLE";
                            readonly value: "typeScriptAndJSXCompatible";
                        };
                        readonly noInlineConfig: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#OBJECTS#NOINLINECONFIG";
                            readonly value: "noInlineConfig";
                        };
                    };
                    readonly functions: {
                        readonly getSourceCodeFromCode: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMCODE";
                            readonly value: "getSourceCodeFromCode";
                        };
                        readonly getSourceCodeFromPath: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMPATH";
                            readonly value: "getSourceCodeFromPath";
                        };
                    };
                    readonly arguments: {
                        readonly code: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#CODE";
                            readonly value: "code";
                        };
                        readonly absolutePath: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#ABSOLUTEPATH";
                            readonly value: "absolutePath";
                        };
                    };
                    readonly properties: {
                        readonly parser: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#PARSER";
                            readonly value: "parser";
                        };
                        readonly parserOptions: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#PARSEROPTIONS";
                            readonly value: "parserOptions";
                        };
                        readonly pEcmaFeatures: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#PECMAFEATURES";
                            readonly value: "parserOptions.ecmaFeatures";
                        };
                        readonly pEJsx: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#PEJSX";
                            readonly value: "parserOptions.ecmaFeatures.jsx";
                        };
                    };
                };
            };
            readonly languageOptions: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#LANGUAGEOPTIONS";
                readonly value: "languageOptions";
            };
            readonly linterOptions: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#LINTEROPTIONS";
                readonly value: "linterOptions";
            };
            readonly eslintSourceCode: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ESLINTSOURCECODE";
                readonly value: "ESLint-generated `SourceCode` object of a file";
            };
            readonly singleError: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SINGLEERROR";
                readonly value: "single error in its `errors` array";
            };
            readonly basedOnMessageAndStatus: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BASEDONMESSAGEANDSTATUS";
                readonly value: "based on the `message` it is meant to display and the `status` it is meant to have";
            };
            readonly code: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CODE";
                readonly value: "code as text of the file";
            };
            readonly absolutePath: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ABSOLUTEPATH";
                readonly value: "absolute path of the file";
            };
            readonly atHand: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ATHAND";
                readonly value: "at hand";
            };
            readonly success_true: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SUCCESS_TRUE";
                readonly value: "success: true";
            };
            readonly success_false: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SUCCESS_FALSE";
                readonly value: "success: false";
            };
            readonly _asserts: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_ASSERTS";
                readonly value: "Asserts";
            };
            readonly whenItShould: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WHENITSHOULD";
                readonly value: "when it should";
            };
            readonly message: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#MESSAGE";
                readonly value: "message";
            };
            readonly status: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#STATUS";
                readonly value: "status";
            };
            readonly success: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SUCCESS";
                readonly value: "success";
            };
            readonly _void: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_VOID";
                readonly value: "Void";
            };
        };
        readonly sharedVariables: {
            readonly words: {
                readonly code: {
                    readonly key: "EN#SHAREDVARIABLES#WORDS#CODE";
                    readonly value: "code";
                };
                readonly parser: {
                    readonly key: "EN#SHAREDVARIABLES#WORDS#PARSER";
                    readonly value: "parser";
                };
            };
            readonly phrases: {};
            readonly wordsAndPhrases: {
                readonly public: {
                    readonly words: {};
                    readonly phrases: {};
                };
            };
            readonly public: {
                readonly errors: {
                    readonly statuses: {
                        readonly codeSupposedToBeString: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#CODESUPPOSEDTOBESTRING";
                            readonly value: "CODE_NOT_STRING";
                        };
                        readonly absolutePathSupposedToBeString: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ABSOLUTEPATHSUPPOSEDTOBESTRING";
                            readonly value: "ABSOLUTE_PATH_NOT_STRING";
                        };
                        readonly absolutePathSupposedToBeAbsolute: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ABSOLUTEPATHSUPPOSEDTOBEABSOLUTE";
                            readonly value: "ABSOLUTE_PATH_NOT_ABSOLUTE";
                        };
                        readonly absolutePathCouldntBeRead: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ABSOLUTEPATHCOULDNTBEREAD";
                            readonly value: "ABSOLUTE_PATH_NOT_FOUND";
                        };
                        readonly jsTsJsxTsxCouldntBeParsed: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#JSTSJSXTSXCOULDNTBEPARSED";
                            readonly value: "SOURCE_CODE_FATAL_SYNTAX";
                        };
                        readonly library: {
                            readonly getSourceCodeFromCodeErrorA: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMCODEERRORA";
                                readonly value: "GETSOURCECODEFROMCODE_ERROR_A";
                            };
                            readonly getSourceCodeFromCodeErrorB: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMCODEERRORB";
                                readonly value: "GETSOURCECODEFROMCODE_ERROR_B";
                            };
                            readonly getSourceCodeFromPathErrorA: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMPATHERRORA";
                                readonly value: "GETSOURCECODEFROMPATH_ERROR_A";
                            };
                            readonly getSourceCodeFromPathErrorB: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMPATHERRORB";
                                readonly value: "GETSOURCECODEFROMPATH_ERROR_B";
                            };
                        };
                    };
                };
                readonly identifiers: {
                    readonly objects: {
                        readonly typeScriptAndJSXCompatible: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#TYPESCRIPTANDJSXCOMPATIBLE";
                            readonly value: "typeScriptAndJSXCompatible";
                        };
                        readonly noInlineConfig: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#NOINLINECONFIG";
                            readonly value: "noInlineConfig";
                        };
                    };
                    readonly functions: {
                        readonly getSourceCodeFromCode: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMCODE";
                            readonly value: "getSourceCodeFromCode";
                        };
                        readonly getSourceCodeFromPath: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMPATH";
                            readonly value: "getSourceCodeFromPath";
                        };
                    };
                    readonly arguments: {
                        readonly code: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CODE";
                            readonly value: "code";
                        };
                        readonly absolutePath: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#ABSOLUTEPATH";
                            readonly value: "absolutePath";
                        };
                    };
                    readonly properties: {
                        readonly parser: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PARSER";
                            readonly value: "parser";
                        };
                        readonly parserOptions: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PARSEROPTIONS";
                            readonly value: "parserOptions";
                        };
                        readonly pEcmaFeatures: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PECMAFEATURES";
                            readonly value: "parserOptions.ecmaFeatures";
                        };
                        readonly pEJsx: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PEJSX";
                            readonly value: "parserOptions.ecmaFeatures.jsx";
                        };
                    };
                };
            };
            readonly notRuntimeVariables: {
                readonly public: {};
            };
        };
    };
    readonly fr: {
        readonly tsDoc: {
            readonly src: {
                readonly comvar: {
                    readonly items: {
                        readonly CODE_SUPPOSED_TO_BE_STRING_STATUS: {
                            readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#CODE_SUPPOSED_TO_BE_STRING_STATUS";
                            readonly value: "En anglais à l'exécution : \"`code` is supposed to be a string.\"";
                        };
                        readonly ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS: {
                            readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_SUPPOSED_TO_BE_STRING_STATUS";
                            readonly value: "En anglais à l'exécution : \"`absolutePath` is supposed to be a string.\"";
                        };
                        readonly ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS: {
                            readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS";
                            readonly value: "En anglais à l'exécution : \"`absolutePath` is supposed to be absolute.\"";
                        };
                        readonly ABSOLUTE_PATH_COULDNT_BE_READ_STATUS: {
                            readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#ABSOLUTE_PATH_COULDNT_BE_READ_STATUS";
                            readonly value: "En anglais à l'exécution : \"Absolute file path could not be read.\"";
                        };
                        readonly JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS: {
                            readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#JS_TS_JSX_TSX_COULDNT_BE_PARSED_STATUS";
                            readonly value: "En anglais à l'exécution : \"JS/TS/JSX/TSX source code could not be parsed.\"";
                        };
                    };
                };
                readonly lib: {
                    readonly consts: {
                        readonly parser: {
                            readonly public: {
                                readonly typeScriptAndJSXCompatible: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#PARSER#PUBLIC#TYPESCRIPTANDJSXCOMPATIBLE";
                                    readonly value: "Objet `languageOptions` pour instances de classes `ESLint` et `Linter` permettant l'analyse statique de fichiers TypeScript et JSX (React).";
                                };
                                readonly noInlineConfig: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#PARSER#PUBLIC#NOINLINECONFIG";
                                    readonly value: "Objet `linterOptions` pour instances de classes `ESLint` et `Linter` désactivant les configurations dans le code lors d'usages programmatiques de ESLint.";
                                };
                            };
                        };
                    };
                    readonly defs: {
                        readonly utils: {
                            readonly public: {
                                readonly getSourceCodeFromCode: {
                                    readonly key: "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#GETSOURCECODEFROMCODE";
                                    readonly value: "Obtient l'objet `SourceCode` généré par ESLint d'un fichier à partir de son code en tant que texte.";
                                };
                                readonly getSourceCodeFromPath: {
                                    readonly key: "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#GETSOURCECODEFROMPATH";
                                    readonly value: "Obtient l'objet `SourceCode` généré par ESLint d'un fichier à partir de son chemin absolu.";
                                };
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly public: {
                                readonly code: {
                                    readonly key: "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CODE";
                                    readonly value: "Le code en tant que texte du fichier concerné.";
                                };
                                readonly absolutePath: {
                                    readonly key: "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ABSOLUTEPATH";
                                    readonly value: "Le chemin absolu du fichier concerné.";
                                };
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly public: {
                                readonly getSourceCodeFromCode: {
                                    readonly key: "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#GETSOURCECODEFROMCODE";
                                    readonly value: "L'objet `SourceCode` généré par ESLint d'un fichier, à partir duquel l'AST (`sourceCode.ast`) et tous les commentaires (`sourceCode.getAllComments()`) peuvent être extraits, à l'intérieur d'un objet `{success: true}` à sa clé `sourceCode`. En cas d'erreur, un objet `{success: false}` est retourné à la place.";
                                };
                                readonly getSourceCodeFromPath: {
                                    readonly key: "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#GETSOURCECODEFROMPATH";
                                    readonly value: "L'objet `SourceCode` généré par ESLint d'un fichier, à partir duquel l'AST (`sourceCode.ast`) et tous les commentaires (`sourceCode.getAllComments()`) peuvent être extraits, à l'intérieur d'un objet `{success: true}` à sa clé `sourceCode`. En cas d'erreur, un objet `{success: false}` est retourné à la place.";
                                };
                            };
                        };
                    };
                };
                readonly tests: {
                    readonly defs: {
                        readonly utils: {
                            readonly assertFailureWithMessage: {
                                readonly key: "FR#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTFAILUREWITHMESSAGE";
                                readonly value: "Confirme que `getSourceCodeFromCode` ou `getSourceCodeFromPath` échoue lorsqu'il se doit.";
                            };
                            readonly assertSuccess: {
                                readonly key: "FR#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTSUCCESS";
                                readonly value: "Confirme que `getSourceCodeFromCode` ou `getSourceCodeFromPath` réussit lorsqu'il se doit.";
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly getSourceCodeResults: {
                                readonly key: "FR#TSDOC#SRC#TESTS#PARAMS#UTILS#GETSOURCECODERESULTS";
                                readonly value: "Les résultats de l'instance de `getSourceCodeFromCode` ou `getSourceCodeFromPath` appelée lors du test, dont le succès ou l'échec est évalué à travers la valeur booléenne de leur clé `success`.";
                            };
                            readonly expectedMessage: {
                                readonly key: "FR#TSDOC#SRC#TESTS#PARAMS#UTILS#EXPECTEDMESSAGE";
                                readonly value: "Le message attendu de l'erreur qui devrait être rencontrée en cas d'échec (`message`), à partir duquel le statut peut être déduit (`status`).";
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly assertFailureWithMessage: {
                                readonly key: "FR#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTFAILUREWITHMESSAGE";
                                readonly value: "Void. (Aucun retour.)";
                            };
                            readonly assertSuccess: {
                                readonly key: "FR#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTSUCCESS";
                                readonly value: "Void. (Aucun retour.)";
                            };
                        };
                    };
                };
            };
        };
        readonly templateFunctions: {
            readonly parserObjects: {
                readonly typeScriptAndJSXCompatible: {
                    readonly key: "FR#TEMPLATEFUNCTIONS#PARSEROBJECTS#TYPESCRIPTANDJSXCOMPATIBLE";
                    readonly value: "Objet `languageOptions` pour instances de classes `ESLint` et `Linter` permettant l'analyse statique de fichiers TypeScript et JSX (React).";
                };
                readonly noInlineConfig: {
                    readonly key: "FR#TEMPLATEFUNCTIONS#PARSEROBJECTS#NOINLINECONFIG";
                    readonly value: "Objet `linterOptions` pour instances de classes `ESLint` et `Linter` désactivant les configurations dans le code lors d'usages programmatiques de ESLint.";
                };
            };
            readonly defGetSourceCodeFrom: {
                readonly code: {
                    readonly key: "FR#TEMPLATEFUNCTIONS#DEFGETSOURCECODEFROM#CODE";
                    readonly value: "Obtient l'objet `SourceCode` généré par ESLint d'un fichier à partir de son code en tant que texte.";
                };
                readonly path: {
                    readonly key: "FR#TEMPLATEFUNCTIONS#DEFGETSOURCECODEFROM#PATH";
                    readonly value: "Obtient l'objet `SourceCode` généré par ESLint d'un fichier à partir de son chemin absolu.";
                };
            };
            readonly defAssert: {
                readonly failure: {
                    readonly key: "FR#TEMPLATEFUNCTIONS#DEFASSERT#FAILURE";
                    readonly value: "Confirme que `getSourceCodeFromCode` ou `getSourceCodeFromPath` échoue lorsqu'il se doit.";
                };
                readonly success: {
                    readonly key: "FR#TEMPLATEFUNCTIONS#DEFASSERT#SUCCESS";
                    readonly value: "Confirme que `getSourceCodeFromCode` ou `getSourceCodeFromPath` réussit lorsqu'il se doit.";
                };
            };
        };
        readonly composedVariablesExclusives: {
            readonly words: {};
            readonly phrases: {};
            readonly eslintSourceCode: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#ESLINTSOURCECODE";
                readonly value: "objet `SourceCode` généré par ESLint d'un fichier";
            };
            readonly singleError: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#SINGLEERROR";
                readonly value: "seule erreur dans son array `errors`";
            };
            readonly basedOnMessageAndStatus: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#BASEDONMESSAGEANDSTATUS";
                readonly value: "basée sur le `message` qu'elle doit montrer et le `status` qu'elle doit avoir";
            };
            readonly code: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#CODE";
                readonly value: "code en tant que texte du fichier";
            };
            readonly absolutePath: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#ABSOLUTEPATH";
                readonly value: "chemin absolu du fichier";
            };
            readonly concerné: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#CONCERNÉ";
                readonly value: "concerné";
            };
            readonly _asserts: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#_ASSERTS";
                readonly value: "Confirme";
            };
            readonly whenItShould: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#WHENITSHOULD";
                readonly value: "lorsqu'il se doit";
            };
            readonly _enAnglais: {
                readonly key: "FR#COMPOSEDVARIABLESEXCLUSIVES#_ENANGLAIS";
                readonly value: "En anglais à l'exécution";
            };
        };
        readonly sharedVariables: {
            readonly words: {};
            readonly phrases: {};
            readonly wordsAndPhrases: {
                readonly public: {
                    readonly words: {};
                    readonly phrases: {};
                };
            };
            readonly public: {
                readonly errors: {
                    readonly statuses: {
                        readonly codeSupposedToBeString: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#CODESUPPOSEDTOBESTRING";
                            readonly value: "CODE_NOT_STRING";
                        };
                        readonly absolutePathSupposedToBeString: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ABSOLUTEPATHSUPPOSEDTOBESTRING";
                            readonly value: "ABSOLUTE_PATH_NOT_STRING";
                        };
                        readonly absolutePathSupposedToBeAbsolute: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ABSOLUTEPATHSUPPOSEDTOBEABSOLUTE";
                            readonly value: "ABSOLUTE_PATH_NOT_ABSOLUTE";
                        };
                        readonly absolutePathCouldntBeRead: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ABSOLUTEPATHCOULDNTBEREAD";
                            readonly value: "ABSOLUTE_PATH_NOT_FOUND";
                        };
                        readonly jsTsJsxTsxCouldntBeParsed: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#JSTSJSXTSXCOULDNTBEPARSED";
                            readonly value: "SOURCE_CODE_FATAL_SYNTAX";
                        };
                        readonly library: {
                            readonly getSourceCodeFromCodeErrorA: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMCODEERRORA";
                                readonly value: "GETSOURCECODEFROMCODE_ERROR_A";
                            };
                            readonly getSourceCodeFromCodeErrorB: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMCODEERRORB";
                                readonly value: "GETSOURCECODEFROMCODE_ERROR_B";
                            };
                            readonly getSourceCodeFromPathErrorA: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMPATHERRORA";
                                readonly value: "GETSOURCECODEFROMPATH_ERROR_A";
                            };
                            readonly getSourceCodeFromPathErrorB: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#LIBRARY#GETSOURCECODEFROMPATHERRORB";
                                readonly value: "GETSOURCECODEFROMPATH_ERROR_B";
                            };
                        };
                    };
                };
                readonly identifiers: {
                    readonly objects: {
                        readonly typeScriptAndJSXCompatible: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#TYPESCRIPTANDJSXCOMPATIBLE";
                            readonly value: "typeScriptAndJSXCompatible";
                        };
                        readonly noInlineConfig: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#NOINLINECONFIG";
                            readonly value: "noInlineConfig";
                        };
                    };
                    readonly functions: {
                        readonly getSourceCodeFromCode: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMCODE";
                            readonly value: "getSourceCodeFromCode";
                        };
                        readonly getSourceCodeFromPath: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#GETSOURCECODEFROMPATH";
                            readonly value: "getSourceCodeFromPath";
                        };
                    };
                    readonly arguments: {
                        readonly code: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CODE";
                            readonly value: "code";
                        };
                        readonly absolutePath: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#ABSOLUTEPATH";
                            readonly value: "absolutePath";
                        };
                    };
                    readonly properties: {
                        readonly parser: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PARSER";
                            readonly value: "parser";
                        };
                        readonly parserOptions: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PARSEROPTIONS";
                            readonly value: "parserOptions";
                        };
                        readonly pEcmaFeatures: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PECMAFEATURES";
                            readonly value: "parserOptions.ecmaFeatures";
                        };
                        readonly pEJsx: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#PEJSX";
                            readonly value: "parserOptions.ecmaFeatures.jsx";
                        };
                    };
                };
            };
            readonly notRuntimeVariables: {
                readonly public: {};
            };
        };
    };
};
