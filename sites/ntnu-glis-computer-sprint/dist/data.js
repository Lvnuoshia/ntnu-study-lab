window.EXAM_DATA = {
  "schemaVersion": "1.0.0",
  "officialNotice": "所有考古題均不提供解答",
  "sourceIndex": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
  "coverage": {
    "sourceYears": [
      115,
      114,
      113,
      112,
      111,
      110,
      109,
      108,
      107,
      106,
      105,
      104,
      103,
      102,
      101,
      100,
      99,
      98,
      97,
      96,
      95,
      94,
      93,
      92,
      91
    ],
    "answerYears": [
      115,
      114,
      113,
      112,
      107,
      106,
      105,
      104,
      103,
      102,
      99,
      98,
      97
    ],
    "missingAnswerYears": [
      91,
      92,
      93,
      94,
      95,
      96,
      100,
      101,
      108,
      109,
      110,
      111
    ],
    "recentTenYears": {
      "range": [
        106,
        115
      ],
      "available": [
        115,
        114,
        113,
        112,
        107,
        106
      ],
      "missing": [
        108,
        109,
        110,
        111
      ]
    }
  },
  "exams": [
    {
      "year": 115,
      "title": "115學年度 計算機概論",
      "sourcePath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "115-1",
          "number": "一",
          "type": "calculation",
          "prompt": "將 {33, 78, 11, 48, 20, 55, 35, 99} 依序由左至右插入空的二元搜尋樹。(A) 畫出完成後的樹；(B) 寫出中序走訪結果；(C) 各鍵被成功搜尋機率相同、每拜訪一節點算一次比較，求平均比較次數。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "樹根為 33；左子樹為 11（其右子為 20）；右子樹為 78，其左子為 48（左子 35、右子 55），右子為 99。中序：11, 20, 33, 35, 48, 55, 78, 99。各鍵比較次數依序為 1,2,2,3,3,4,4,3，合計 22，平均 22/8=2.75 次。",
          "explanation": "BST 左小右大；成功搜尋比較次數等於節點深度加 1。",
          "keyPoints": [
            "BST 插入",
            "中序為遞增序列",
            "平均比較 2.75"
          ],
          "topic": "資料結構",
          "points": 15,
          "examYear": 115,
          "originalNumber": "一",
          "originalType": "calculation",
          "originalQuestion": "將 {33, 78, 11, 48, 20, 55, 35, 99} 依序由左至右插入空的二元搜尋樹。(A) 畫出完成後的樹；(B) 寫出中序走訪結果；(C) 各鍵被成功搜尋機率相同、每拜訪一節點算一次比較，求平均比較次數。",
          "referenceAnswer": "樹根為 33；左子樹為 11（其右子為 20）；右子樹為 78，其左子為 48（左子 35、右子 55），右子為 99。中序：11, 20, 33, 35, 48, 55, 78, 99。各鍵比較次數依序為 1,2,2,3,3,4,4,3，合計 22，平均 22/8=2.75 次。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "BST 左小右大；成功搜尋比較次數等於節點深度加 1。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "BST 插入",
            "中序為遞增序列",
            "平均比較 2.75"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "39f022e5c1d637fc3a1614ab51a3065b47c2be6ebd69977e3bef52dc95a58bb0"
          }
        },
        {
          "id": "115-2",
          "number": "二",
          "type": "essay",
          "prompt": "設計 LLM 聊天機器人作為學習 AI 助教，列出 3 項倫理議題；每項用具體情境說明倫理風險、可能後果與因應方式。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "1. 隱私與資料治理：學生貼入含姓名、成績或個資的作業；可能造成外洩、二次利用與違反個資規範。因應為資料最小化、去識別、明確告知同意、權限與保存期限、禁止拿對話任意再訓練。2. 偏誤與公平：模型對非母語或特定背景學生給出較差回饋；可能擴大學習落差。因應為用多元案例做偏誤測試、人工複核、申訴管道與持續稽核。3. 學術誠信與過度依賴：學生直接交付模型生成答案；後果是抄襲、能力退化與評量失真。因應為要求揭露 AI 使用、保留推理與引用、用口試/歷程評量，並把助教設計為提示與回饋而非代答。",
          "explanation": "高分答案要同時寫出具體情境、風險、後果與可操作治理措施。",
          "keyPoints": [
            "隱私",
            "公平偏誤",
            "學術誠信",
            "人為監督"
          ],
          "topic": "AI倫理",
          "points": 15,
          "examYear": 115,
          "originalNumber": "二",
          "originalType": "essay",
          "originalQuestion": "設計 LLM 聊天機器人作為學習 AI 助教，列出 3 項倫理議題；每項用具體情境說明倫理風險、可能後果與因應方式。",
          "referenceAnswer": "1. 隱私與資料治理：學生貼入含姓名、成績或個資的作業；可能造成外洩、二次利用與違反個資規範。因應為資料最小化、去識別、明確告知同意、權限與保存期限、禁止拿對話任意再訓練。2. 偏誤與公平：模型對非母語或特定背景學生給出較差回饋；可能擴大學習落差。因應為用多元案例做偏誤測試、人工複核、申訴管道與持續稽核。3. 學術誠信與過度依賴：學生直接交付模型生成答案；後果是抄襲、能力退化與評量失真。因應為要求揭露 AI 使用、保留推理與引用、用口試/歷程評量，並把助教設計為提示與回饋而非代答。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "高分答案要同時寫出具體情境、風險、後果與可操作治理措施。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "隱私",
            "公平偏誤",
            "學術誠信",
            "人為監督"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "20ff695330aee932f0a5ce8865b686d178feace94e17f873bbc39fdce9ba4f91"
          }
        },
        {
          "id": "115-3",
          "number": "三",
          "type": "essay",
          "prompt": "說明檢索增強生成（RAG）如何減少生成式 AI 的幻覺。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "RAG 先將使用者問題轉成檢索查詢，從可信且可更新的文件庫找出相關段落，再把問題與檢索內容一併放入提示，要求模型依據內容生成並附來源。它以外部證據約束回答，補足模型參數中的過時或缺漏知識，且引用可供查核，因此能降低無根據編造。RAG 不能保證零幻覺；若檢索錯誤、文件品質差或模型忽略脈絡仍會出錯，故還需權威資料、重排序、拒答門檻與答案驗證。",
          "explanation": "核心是「先檢索、再以證據生成」，並應指出其限制。",
          "keyPoints": [
            "檢索可信資料",
            "grounding",
            "來源引用",
            "不能完全消除幻覺"
          ],
          "topic": "生成式AI",
          "points": 10,
          "examYear": 115,
          "originalNumber": "三",
          "originalType": "essay",
          "originalQuestion": "說明檢索增強生成（RAG）如何減少生成式 AI 的幻覺。",
          "referenceAnswer": "RAG 先將使用者問題轉成檢索查詢，從可信且可更新的文件庫找出相關段落，再把問題與檢索內容一併放入提示，要求模型依據內容生成並附來源。它以外部證據約束回答，補足模型參數中的過時或缺漏知識，且引用可供查核，因此能降低無根據編造。RAG 不能保證零幻覺；若檢索錯誤、文件品質差或模型忽略脈絡仍會出錯，故還需權威資料、重排序、拒答門檻與答案驗證。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "核心是「先檢索、再以證據生成」，並應指出其限制。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "檢索可信資料",
            "grounding",
            "來源引用",
            "不能完全消除幻覺"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "62cf55f02dbe717adab57b5a2e74e3baa6bea98000360402c164025c2298a3f1"
          }
        },
        {
          "id": "115-4-1",
          "number": "四-1",
          "type": "single",
          "prompt": "二進制 10011101 轉換為 16 進制為多少？",
          "options": [
            {
              "key": "A",
              "text": "9B"
            },
            {
              "key": "B",
              "text": "9C"
            },
            {
              "key": "C",
              "text": "9D"
            },
            {
              "key": "D",
              "text": "9E"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "9D",
          "explanation": "1001=9，1101=D。",
          "keyPoints": [
            "四位一組"
          ],
          "topic": "數系",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-1",
          "originalType": "single",
          "originalQuestion": "二進制 10011101 轉換為 16 進制為多少？",
          "referenceAnswer": "9D",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "1001=9，1101=D。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "四位一組"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6b0b93fbdc59373d254bbb6b396cb49f774bcce249864ead3ad2944c65ac0a92"
          }
        },
        {
          "id": "115-4-2",
          "number": "四-2",
          "type": "single",
          "prompt": "一般電腦中，一個 byte 通常等於幾個 bits？",
          "options": [
            {
              "key": "A",
              "text": "2"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "16"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "8 bits",
          "explanation": "1 byte 定義為 8 bits。",
          "keyPoints": [
            "1 byte=8 bits"
          ],
          "topic": "計算機基礎",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-2",
          "originalType": "single",
          "originalQuestion": "一般電腦中，一個 byte 通常等於幾個 bits？",
          "referenceAnswer": "8 bits",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "1 byte 定義為 8 bits。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "1 byte=8 bits"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "71f9c910c616b210018caa060621f0e5d0e4005b85e69deaefac2b551743b66f"
          }
        },
        {
          "id": "115-4-3",
          "number": "四-3",
          "type": "single",
          "prompt": "何者最符合作業系統的死結（deadlock）？",
          "options": [
            {
              "key": "A",
              "text": "行程執行太快而提早結束"
            },
            {
              "key": "B",
              "text": "多個行程彼此等待對方釋放資源，導致都無法繼續"
            },
            {
              "key": "C",
              "text": "行程使用 CPU 過多導致系統變慢"
            },
            {
              "key": "D",
              "text": "使用者同時開啟太多視窗"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "多個行程循環等待資源而無法前進。",
          "explanation": "死結不是單純效能下降，而是彼此永久等待。",
          "keyPoints": [
            "循環等待"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-3",
          "originalType": "single",
          "originalQuestion": "何者最符合作業系統的死結（deadlock）？",
          "referenceAnswer": "多個行程循環等待資源而無法前進。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "死結不是單純效能下降，而是彼此永久等待。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "循環等待"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "fea48cd3fde43c379ec0f4d597c05e72677433277b9a961531eda0821312f292"
          }
        },
        {
          "id": "115-4-4",
          "number": "四-4",
          "type": "single",
          "prompt": "資料表中用來唯一識別每一筆紀錄的欄位是？",
          "options": [
            {
              "key": "A",
              "text": "外來鍵"
            },
            {
              "key": "B",
              "text": "主鍵"
            },
            {
              "key": "C",
              "text": "索引鍵"
            },
            {
              "key": "D",
              "text": "候選鍵"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "主鍵（Primary Key）。",
          "explanation": "主鍵必須唯一且不可為 NULL。",
          "keyPoints": [
            "唯一識別"
          ],
          "topic": "資料庫",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-4",
          "originalType": "single",
          "originalQuestion": "資料表中用來唯一識別每一筆紀錄的欄位是？",
          "referenceAnswer": "主鍵（Primary Key）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "主鍵必須唯一且不可為 NULL。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "唯一識別"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "be39b27a8276a433c59e7e546e5ba6d0d7b8ecc4c9e859fed19ebe8bac13c309"
          }
        },
        {
          "id": "115-4-5",
          "number": "四-5",
          "type": "single",
          "prompt": "Product(id,name,price) 依價格由高到低排序的正確 SQL？",
          "options": [
            {
              "key": "A",
              "text": "SELECT * FROM Product ORDER BY price ASC;"
            },
            {
              "key": "B",
              "text": "SELECT * FROM Product ORDER BY price DESC;"
            },
            {
              "key": "C",
              "text": "SELECT * FROM Product SORT BY price ASC;"
            },
            {
              "key": "D",
              "text": "SELECT * FROM Product SORT BY price DESC;"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "SELECT * FROM Product ORDER BY price DESC;",
          "explanation": "ORDER BY 是排序子句，DESC 為降冪。",
          "keyPoints": [
            "ORDER BY DESC"
          ],
          "topic": "SQL",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-5",
          "originalType": "single",
          "originalQuestion": "Product(id,name,price) 依價格由高到低排序的正確 SQL？",
          "referenceAnswer": "SELECT * FROM Product ORDER BY price DESC;",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "ORDER BY 是排序子句，DESC 為降冪。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "ORDER BY DESC"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a77f74fcaf1776c3f8307719fde87f9147e836c8fc3c3b2bfa14694aaeb4c7b0"
          }
        },
        {
          "id": "115-4-6",
          "number": "四-6",
          "type": "single",
          "prompt": "何者主要屬於非監督式學習演算法？",
          "options": [
            {
              "key": "A",
              "text": "Decision Tree"
            },
            {
              "key": "B",
              "text": "Logistic Regression"
            },
            {
              "key": "C",
              "text": "SVM"
            },
            {
              "key": "D",
              "text": "K-means Clustering"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "K-means 分群。",
          "explanation": "K-means 不需類別標籤；其餘常用於監督式分類。",
          "keyPoints": [
            "分群",
            "無標籤"
          ],
          "topic": "機器學習",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-6",
          "originalType": "single",
          "originalQuestion": "何者主要屬於非監督式學習演算法？",
          "referenceAnswer": "K-means 分群。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "K-means 不需類別標籤；其餘常用於監督式分類。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "分群",
            "無標籤"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d2cad950bcf4faa356d27d3f479a4820107c26bc85fa820e6c02eef44995eead"
          }
        },
        {
          "id": "115-4-7",
          "number": "四-7",
          "type": "single",
          "prompt": "深度學習主要以哪一類模型架構為基礎？",
          "options": [
            {
              "key": "A",
              "text": "決策樹"
            },
            {
              "key": "B",
              "text": "支援向量機"
            },
            {
              "key": "C",
              "text": "群聚分析"
            },
            {
              "key": "D",
              "text": "類神經網路"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "類神經網路。",
          "explanation": "深度指多層神經網路的表示學習。",
          "keyPoints": [
            "多層神經網路"
          ],
          "topic": "機器學習",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-7",
          "originalType": "single",
          "originalQuestion": "深度學習主要以哪一類模型架構為基礎？",
          "referenceAnswer": "類神經網路。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "深度指多層神經網路的表示學習。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "多層神經網路"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "8c09f9f597c2f4883dda0b21eb8cfeb5afa4a59a6b38cc0a229a71bba0715f9d"
          }
        },
        {
          "id": "115-4-8",
          "number": "四-8",
          "type": "single",
          "prompt": "myFunction 以兩層 while 各執行 n 次並在內層做常數工作，其時間複雜度為？",
          "options": [
            {
              "key": "A",
              "text": "Θ(n)"
            },
            {
              "key": "B",
              "text": "Θ(2n)"
            },
            {
              "key": "C",
              "text": "Θ(n^2)"
            },
            {
              "key": "D",
              "text": "Θ(2n^2)"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "Θ(n^2)。",
          "explanation": "內外層共執行 n×n 次；常數係數不影響 Θ。",
          "keyPoints": [
            "巢狀迴圈"
          ],
          "topic": "演算法",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-8",
          "originalType": "single",
          "originalQuestion": "myFunction 以兩層 while 各執行 n 次並在內層做常數工作，其時間複雜度為？",
          "referenceAnswer": "Θ(n^2)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "內外層共執行 n×n 次；常數係數不影響 Θ。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "巢狀迴圈"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "e81b8f30594f8eeb08f44587590d197537ab17ca0df5905f462acbeddc7f8667"
          }
        },
        {
          "id": "115-4-9",
          "number": "四-9",
          "type": "single",
          "prompt": "二維陣列 A[i,j] 索引由 1 開始、column-major 儲存。A[1,1] 位址 7、A[2,4] 位址 39、A[3,2] 位址 21，A[4,5] 位址為何？",
          "options": [
            {
              "key": "A",
              "text": "51"
            },
            {
              "key": "B",
              "text": "52"
            },
            {
              "key": "C",
              "text": "53"
            },
            {
              "key": "D",
              "text": "54"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "53。",
          "explanation": "位址=7+[(i-1)+m(j-1)]w。由條件解得列數 m=5、元素大小 w=2；A[4,5]=7+(3+20)×2=53。",
          "keyPoints": [
            "column-major",
            "m=5",
            "w=2"
          ],
          "topic": "資料結構",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-9",
          "originalType": "single",
          "originalQuestion": "二維陣列 A[i,j] 索引由 1 開始、column-major 儲存。A[1,1] 位址 7、A[2,4] 位址 39、A[3,2] 位址 21，A[4,5] 位址為何？",
          "referenceAnswer": "53。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "位址=7+[(i-1)+m(j-1)]w。由條件解得列數 m=5、元素大小 w=2；A[4,5]=7+(3+20)×2=53。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "column-major",
            "m=5",
            "w=2"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "34d05538bca1fe721763bf418443901ac9200b525887753e99e58998f9f8debc"
          }
        },
        {
          "id": "115-4-10",
          "number": "四-10",
          "type": "single",
          "prompt": "遞迴函式 n=1 回傳 1，否則回傳 n+f(n-1)；print(f(100)) 輸出？",
          "options": [
            {
              "key": "A",
              "text": "100"
            },
            {
              "key": "B",
              "text": "1050"
            },
            {
              "key": "C",
              "text": "4950"
            },
            {
              "key": "D",
              "text": "5050"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "5050。",
          "explanation": "1+2+...+100=100×101/2。",
          "keyPoints": [
            "等差級數"
          ],
          "topic": "程式設計",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-10",
          "originalType": "single",
          "originalQuestion": "遞迴函式 n=1 回傳 1，否則回傳 n+f(n-1)；print(f(100)) 輸出？",
          "referenceAnswer": "5050。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "1+2+...+100=100×101/2。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "等差級數"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "aba76522f3d3063615c4cff0dfbb6f0da30a012e1ab0a72b06e39f02f8b202d2"
          }
        },
        {
          "id": "115-4-11",
          "number": "四-11",
          "type": "single",
          "prompt": "Python 中哪一個運算會產生錯誤？",
          "options": [
            {
              "key": "A",
              "text": "3+5"
            },
            {
              "key": "B",
              "text": "3*\"5\""
            },
            {
              "key": "C",
              "text": "\"3\"+\"5\""
            },
            {
              "key": "D",
              "text": "3+\"5\""
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "3+\"5\" 會產生 TypeError。",
          "explanation": "整數不能直接與字串相加；整數乘字串則是重複字串。",
          "keyPoints": [
            "型別錯誤"
          ],
          "topic": "Python",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-11",
          "originalType": "single",
          "originalQuestion": "Python 中哪一個運算會產生錯誤？",
          "referenceAnswer": "3+\"5\" 會產生 TypeError。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "整數不能直接與字串相加；整數乘字串則是重複字串。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "型別錯誤"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "dc44965af4f00dcba31d9287c0415b0cb5668cbe1d2d4a4b61eb7b71034dd9a6"
          }
        },
        {
          "id": "115-4-12",
          "number": "四-12",
          "type": "single",
          "prompt": "Python 字串的特性是？",
          "options": [
            {
              "key": "A",
              "text": "可直接修改某個字元"
            },
            {
              "key": "B",
              "text": "字串是 immutable"
            },
            {
              "key": "C",
              "text": "只能包含英文字母"
            },
            {
              "key": "D",
              "text": "字串是 mutable"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "字串是不可變（immutable）資料型態。",
          "explanation": "修改會建立新字串，不能原地改單一字元。",
          "keyPoints": [
            "immutable"
          ],
          "topic": "Python",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-12",
          "originalType": "single",
          "originalQuestion": "Python 字串的特性是？",
          "referenceAnswer": "字串是不可變（immutable）資料型態。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "修改會建立新字串，不能原地改單一字元。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "immutable"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a1d03b790d8515fa7b79d63acb940522fd1bf9224856538837e8710f0884d5eb"
          }
        },
        {
          "id": "115-4-13",
          "number": "四-13",
          "type": "single",
          "prompt": "布林運算式 (A∧B)∨(A∧C) 等價於何者？",
          "options": [
            {
              "key": "A",
              "text": "A∧(B∨C)"
            },
            {
              "key": "B",
              "text": "(A∨B)∧C"
            },
            {
              "key": "C",
              "text": "A∨(B∧C)"
            },
            {
              "key": "D",
              "text": "(A∧B)∧C"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "A∧(B∨C)。",
          "explanation": "套用布林代數分配律。",
          "keyPoints": [
            "分配律"
          ],
          "topic": "離散數學",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-13",
          "originalType": "single",
          "originalQuestion": "布林運算式 (A∧B)∨(A∧C) 等價於何者？",
          "referenceAnswer": "A∧(B∨C)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "套用布林代數分配律。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "分配律"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "2cf531d249bfe52739b5a97656d90134c664f0b2a7b3d09bdba9a0aa80bc3f28"
          }
        },
        {
          "id": "115-4-14",
          "number": "四-14",
          "type": "single",
          "prompt": "何者時間複雜度成長最快？",
          "options": [
            {
              "key": "A",
              "text": "O(n log n)"
            },
            {
              "key": "B",
              "text": "O(n^2)"
            },
            {
              "key": "C",
              "text": "O(2^n)"
            },
            {
              "key": "D",
              "text": "O(n!)"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "O(n!)。",
          "explanation": "大 n 時 n! 的成長快於 2^n、n^2 與 n log n。",
          "keyPoints": [
            "成長率排序"
          ],
          "topic": "演算法",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-14",
          "originalType": "single",
          "originalQuestion": "何者時間複雜度成長最快？",
          "referenceAnswer": "O(n!)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "大 n 時 n! 的成長快於 2^n、n^2 與 n log n。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "成長率排序"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "701a429e856c74c1694c8777fad289d1bf4ff37687501d62778a7244daaf0546"
          }
        },
        {
          "id": "115-4-15",
          "number": "四-15",
          "type": "single",
          "prompt": "何者不是作業系統的主要功能？",
          "options": [
            {
              "key": "A",
              "text": "行程管理"
            },
            {
              "key": "B",
              "text": "記憶體管理"
            },
            {
              "key": "C",
              "text": "檔案管理"
            },
            {
              "key": "D",
              "text": "資料庫設計"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "資料庫設計。",
          "explanation": "行程、記憶體、檔案都是 OS 核心管理項目。",
          "keyPoints": [
            "OS 功能"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-15",
          "originalType": "single",
          "originalQuestion": "何者不是作業系統的主要功能？",
          "referenceAnswer": "資料庫設計。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "行程、記憶體、檔案都是 OS 核心管理項目。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "OS 功能"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "42433f29a03d1bb84e764b5c1bd1f1d961aecc8befcdbd31e352e956cd6fc083"
          }
        },
        {
          "id": "115-4-16",
          "number": "四-16",
          "type": "single",
          "prompt": "何種儲存裝置屬於揮發性記憶體？",
          "options": [
            {
              "key": "A",
              "text": "Hard Disk"
            },
            {
              "key": "B",
              "text": "SSD"
            },
            {
              "key": "C",
              "text": "RAM"
            },
            {
              "key": "D",
              "text": "CD/DVD"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "RAM。",
          "explanation": "斷電後 RAM 內容會消失。",
          "keyPoints": [
            "揮發性"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-16",
          "originalType": "single",
          "originalQuestion": "何種儲存裝置屬於揮發性記憶體？",
          "referenceAnswer": "RAM。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "斷電後 RAM 內容會消失。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "揮發性"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f4a067fbcd2babc9e915d26cec6b393a77150659f3b19830e07adcaab9352420"
          }
        },
        {
          "id": "115-4-17",
          "number": "四-17",
          "type": "single",
          "prompt": "8-bit 無號整數做一次 logical right shift，結果一定如何？",
          "options": [
            {
              "key": "A",
              "text": "數值乘以2"
            },
            {
              "key": "B",
              "text": "數值除以2且無條件捨去"
            },
            {
              "key": "C",
              "text": "最高位元補1"
            },
            {
              "key": "D",
              "text": "保留最低位元"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "等同整數除以 2 並捨去餘數。",
          "explanation": "邏輯右移最高位補 0，最低位被移除。",
          "keyPoints": [
            "右移除2"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-17",
          "originalType": "single",
          "originalQuestion": "8-bit 無號整數做一次 logical right shift，結果一定如何？",
          "referenceAnswer": "等同整數除以 2 並捨去餘數。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "邏輯右移最高位補 0，最低位被移除。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "右移除2"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b47a384ada95169b1d58fbf1db340316dbf5342dad24bb11357f7944e2c46217"
          }
        },
        {
          "id": "115-4-18",
          "number": "四-18",
          "type": "single",
          "prompt": "快取記憶體（Cache）的主要目的？",
          "options": [
            {
              "key": "A",
              "text": "增加主記憶體容量"
            },
            {
              "key": "B",
              "text": "降低 CPU 與主記憶體之間的速度落差"
            },
            {
              "key": "C",
              "text": "取代主記憶體"
            },
            {
              "key": "D",
              "text": "提供永久性儲存"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "降低 CPU 與主記憶體間的速度落差。",
          "explanation": "Cache 利用時間與空間區域性保存常用資料。",
          "keyPoints": [
            "memory hierarchy"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-18",
          "originalType": "single",
          "originalQuestion": "快取記憶體（Cache）的主要目的？",
          "referenceAnswer": "降低 CPU 與主記憶體間的速度落差。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Cache 利用時間與空間區域性保存常用資料。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "memory hierarchy"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "aa6bc5ba4a17f3d2c40fa72824b470ec5ccdb38483d53ccf1cfcc08185808831"
          }
        },
        {
          "id": "115-4-19",
          "number": "四-19",
          "type": "single",
          "prompt": "多工 OS 中 time slice 的目的？",
          "options": [
            {
              "key": "A",
              "text": "讓行程真正同時執行"
            },
            {
              "key": "B",
              "text": "提高 CPU 時脈"
            },
            {
              "key": "C",
              "text": "確保各行程公平使用 CPU"
            },
            {
              "key": "D",
              "text": "減少 I/O 裝置等待"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "在時間分享下公平分配 CPU。",
          "explanation": "時間片到期即可能切換行程，避免單一行程長期占用。",
          "keyPoints": [
            "公平排程"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-19",
          "originalType": "single",
          "originalQuestion": "多工 OS 中 time slice 的目的？",
          "referenceAnswer": "在時間分享下公平分配 CPU。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "時間片到期即可能切換行程，避免單一行程長期占用。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "公平排程"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "06511783b43ee14c877eb9638cf770d19fc8860bdb7f859e6ded6b1572c0e6e7"
          }
        },
        {
          "id": "115-4-20",
          "number": "四-20",
          "type": "single",
          "prompt": "關聯式資料庫中外來鍵的主要功能？",
          "options": [
            {
              "key": "A",
              "text": "提升查詢效率"
            },
            {
              "key": "B",
              "text": "保證資料唯一性"
            },
            {
              "key": "C",
              "text": "維護資料間的參照完整性"
            },
            {
              "key": "D",
              "text": "取代主鍵"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "維護參照完整性。",
          "explanation": "外來鍵值必須參照目標表既有鍵值（或依定義允許 NULL）。",
          "keyPoints": [
            "referential integrity"
          ],
          "topic": "資料庫",
          "points": 3,
          "examYear": 115,
          "originalNumber": "四-20",
          "originalType": "single",
          "originalQuestion": "關聯式資料庫中外來鍵的主要功能？",
          "referenceAnswer": "維護參照完整性。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "外來鍵值必須參照目標表既有鍵值（或依定義允許 NULL）。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "referential integrity"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "115碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/115_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a44bb01c000edbe82a99737d4de93df1eb0686e8d541bea90389d74345e3f919"
          }
        }
      ]
    },
    {
      "year": 114,
      "title": "114學年度 計算機概論",
      "sourcePath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "114-1",
          "number": "一",
          "type": "essay",
          "prompt": "(A) 從資料來源、輸入方式與結果說明搜尋引擎 Query 與 LLM Prompting 的不同；(B) 從學習方式說明 Chain of Thought 與 One-shot Prompting 的差異。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "(A) Query 通常是短關鍵字/結構化條件，搜尋引擎比對已索引網頁，輸出相關文件排名；Prompt 可含角色、任務、背景、限制、格式與範例，LLM 依參數與上下文生成新文字，結果具機率性，必要時需檢索與查證。(B) One-shot 是在提示中給一個輸入輸出示例，讓模型模仿格式或任務；CoT 是用分步推理示例或指示，引導模型把多步問題拆解。前者重「一個示範」，後者重「推理步驟」，兩者可併用。",
          "explanation": "比較題要逐欄對照，避免只下定義。",
          "keyPoints": [
            "索引檢索 vs 生成",
            "Prompt 結構",
            "示例 vs 分步推理"
          ],
          "topic": "資訊檢索與生成式AI",
          "points": 15,
          "examYear": 114,
          "originalNumber": "一",
          "originalType": "essay",
          "originalQuestion": "(A) 從資料來源、輸入方式與結果說明搜尋引擎 Query 與 LLM Prompting 的不同；(B) 從學習方式說明 Chain of Thought 與 One-shot Prompting 的差異。",
          "referenceAnswer": "(A) Query 通常是短關鍵字/結構化條件，搜尋引擎比對已索引網頁，輸出相關文件排名；Prompt 可含角色、任務、背景、限制、格式與範例，LLM 依參數與上下文生成新文字，結果具機率性，必要時需檢索與查證。(B) One-shot 是在提示中給一個輸入輸出示例，讓模型模仿格式或任務；CoT 是用分步推理示例或指示，引導模型把多步問題拆解。前者重「一個示範」，後者重「推理步驟」，兩者可併用。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "比較題要逐欄對照，避免只下定義。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "索引檢索 vs 生成",
            "Prompt 結構",
            "示例 vs 分步推理"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d1b5d8310fa5a342c02484ca9ca72eea06f31018b9cca267fa2bcb39459971bb"
          }
        },
        {
          "id": "114-2",
          "number": "二",
          "type": "essay",
          "prompt": "身為程式設計教師，如何降低學生過度依賴 ChatGPT 直接拿答案，並說明理由？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "採用「允許但可追溯」策略：先要求學生寫問題分析、測試案例與偽碼，再使用 AI；每次提交附 prompt、修改紀錄與對 AI 錯誤的驗證。評量改為課堂限時實作、口頭 code review、逐步除錯與個人化變形題，使只貼答案無法通過。AI 的回應模式設定為先提問、給提示與測試而非完整解答；分階段繳交並以 Git/歷程檔檢查演進。另教導引用、授權、隱私與幻覺。這些措施保留即時回饋優點，同時讓分數依據可觀察的思考、解釋及驗證能力。",
          "explanation": "拿分關鍵是策略可執行，並能對應到學習目標與評量可信度。",
          "keyPoints": [
            "歷程評量",
            "口試與 code review",
            "AI 使用揭露",
            "提示不代答"
          ],
          "topic": "AI教育",
          "points": 15,
          "examYear": 114,
          "originalNumber": "二",
          "originalType": "essay",
          "originalQuestion": "身為程式設計教師，如何降低學生過度依賴 ChatGPT 直接拿答案，並說明理由？",
          "referenceAnswer": "採用「允許但可追溯」策略：先要求學生寫問題分析、測試案例與偽碼，再使用 AI；每次提交附 prompt、修改紀錄與對 AI 錯誤的驗證。評量改為課堂限時實作、口頭 code review、逐步除錯與個人化變形題，使只貼答案無法通過。AI 的回應模式設定為先提問、給提示與測試而非完整解答；分階段繳交並以 Git/歷程檔檢查演進。另教導引用、授權、隱私與幻覺。這些措施保留即時回饋優點，同時讓分數依據可觀察的思考、解釋及驗證能力。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "拿分關鍵是策略可執行，並能對應到學習目標與評量可信度。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "歷程評量",
            "口試與 code review",
            "AI 使用揭露",
            "提示不代答"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "706f749dd495df3d2f857bae91f75b3c50098d391894a5eaa5aad4f383c52c46"
          }
        },
        {
          "id": "114-3",
          "number": "三",
          "type": "essay",
          "prompt": "說明 Call by Value 與 Call by Reference。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Call by Value 把實際參數的值複製給形式參數，函式內改形式參數不會改呼叫端變數，但複製大型資料可能有成本。Call by Reference 傳入變數/物件位置的參照，形式參數與實際參數指向同一資料，函式內修改可反映到呼叫端，效率較高但副作用與耦合較大。補充：Python 採 object sharing（傳物件參照的值），重新綁定不影響呼叫端，但修改可變物件內容會影響。",
          "explanation": "須同時比較傳遞內容、可見副作用與成本。",
          "keyPoints": [
            "複製值",
            "共享參照",
            "副作用"
          ],
          "topic": "程式設計",
          "points": 10,
          "examYear": 114,
          "originalNumber": "三",
          "originalType": "essay",
          "originalQuestion": "說明 Call by Value 與 Call by Reference。",
          "referenceAnswer": "Call by Value 把實際參數的值複製給形式參數，函式內改形式參數不會改呼叫端變數，但複製大型資料可能有成本。Call by Reference 傳入變數/物件位置的參照，形式參數與實際參數指向同一資料，函式內修改可反映到呼叫端，效率較高但副作用與耦合較大。補充：Python 採 object sharing（傳物件參照的值），重新綁定不影響呼叫端，但修改可變物件內容會影響。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "須同時比較傳遞內容、可見副作用與成本。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "複製值",
            "共享參照",
            "副作用"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "1df16a190bb15710ef54bbd61395654c42b6a073986478c792635140538457ca"
          }
        },
        {
          "id": "114-4-1",
          "number": "四-1",
          "type": "single",
          "prompt": "OOP 中何者可達到資訊隱藏？",
          "options": [
            {
              "key": "A",
              "text": "Identity"
            },
            {
              "key": "B",
              "text": "Encapsulation"
            },
            {
              "key": "C",
              "text": "Inheritance"
            },
            {
              "key": "D",
              "text": "Polymorphism"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "Encapsulation。",
          "explanation": "封裝以介面隱藏內部狀態與實作。",
          "keyPoints": [
            "封裝"
          ],
          "topic": "程式設計",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-1",
          "originalType": "single",
          "originalQuestion": "OOP 中何者可達到資訊隱藏？",
          "referenceAnswer": "Encapsulation。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "封裝以介面隱藏內部狀態與實作。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "封裝"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "9d91c1535463f21d35d86f9879c3ea96f72fba3dd78a9fecea2e979f1296ff5f"
          }
        },
        {
          "id": "114-4-2",
          "number": "四-2",
          "type": "single",
          "prompt": "參考串 1,2,3,4,1,2,5,1,2,3,4,5，三個 frame，LRU 會有幾次 page fault？",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "11"
            },
            {
              "key": "D",
              "text": "8"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "10 次。",
          "explanation": "依序缺頁為 1,2,3,4,1,2,5,3,4,5；第 8、9 次參照 1、2 命中。",
          "keyPoints": [
            "LRU",
            "10 faults"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-2",
          "originalType": "single",
          "originalQuestion": "參考串 1,2,3,4,1,2,5,1,2,3,4,5，三個 frame，LRU 會有幾次 page fault？",
          "referenceAnswer": "10 次。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "依序缺頁為 1,2,3,4,1,2,5,3,4,5；第 8、9 次參照 1、2 命中。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "LRU",
            "10 faults"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "60151cf957cd5a7d3fbe53ee7cba2140edcd8770ba435c5b38729946038d0e55"
          }
        },
        {
          "id": "114-4-3",
          "number": "四-3",
          "type": "single",
          "prompt": "何種技巧最能提高 LLM 回應準確性？",
          "options": [
            {
              "key": "A",
              "text": "提供足夠背景資訊"
            },
            {
              "key": "B",
              "text": "使用模糊問題描述"
            },
            {
              "key": "C",
              "text": "只給單一關鍵字"
            },
            {
              "key": "D",
              "text": "避免使用範例"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "提供足夠且相關的背景資訊。",
          "explanation": "清楚脈絡、限制與輸出格式能降低歧義。",
          "keyPoints": [
            "context"
          ],
          "topic": "生成式AI",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-3",
          "originalType": "single",
          "originalQuestion": "何種技巧最能提高 LLM 回應準確性？",
          "referenceAnswer": "提供足夠且相關的背景資訊。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "清楚脈絡、限制與輸出格式能降低歧義。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "context"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "4d4e5a56123437da3700f8a750f048df0e9a9a6800a4c65aec912987eb3a1022"
          }
        },
        {
          "id": "114-4-4",
          "number": "四-4",
          "type": "single",
          "prompt": "F1-score 是哪兩項指標的調和平均？",
          "options": [
            {
              "key": "A",
              "text": "Sensitivity, Precision"
            },
            {
              "key": "B",
              "text": "Precision, Recall"
            },
            {
              "key": "C",
              "text": "Sensitivity, Specificity"
            },
            {
              "key": "D",
              "text": "Accuracy, Precision"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "Precision 與 Recall。",
          "explanation": "F1=2PR/(P+R)。",
          "keyPoints": [
            "F1"
          ],
          "topic": "資訊檢索",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-4",
          "originalType": "single",
          "originalQuestion": "F1-score 是哪兩項指標的調和平均？",
          "referenceAnswer": "Precision 與 Recall。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "F1=2PR/(P+R)。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "F1"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "97370158174a6a58a99db003bd09e97df37ad540ec0c5af974cd86d91e49fc9c"
          }
        },
        {
          "id": "114-4-5",
          "number": "四-5",
          "type": "single",
          "prompt": "256 灰階、200×200 未壓縮影像需要多少位元？",
          "options": [
            {
              "key": "A",
              "text": "102,400"
            },
            {
              "key": "B",
              "text": "8,000"
            },
            {
              "key": "C",
              "text": "4,000"
            },
            {
              "key": "D",
              "text": "320,000"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "320,000 bits。",
          "explanation": "256 灰階需 8 bits/pixel；200×200×8=320,000。",
          "keyPoints": [
            "位深度"
          ],
          "topic": "多媒體",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-5",
          "originalType": "single",
          "originalQuestion": "256 灰階、200×200 未壓縮影像需要多少位元？",
          "referenceAnswer": "320,000 bits。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "256 灰階需 8 bits/pixel；200×200×8=320,000。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "位深度"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "4bae1a2feaed40b62a74983c7175fec8944f5911f294b84d5a1ac11cd7847b06"
          }
        },
        {
          "id": "114-4-6",
          "number": "四-6",
          "type": "single",
          "prompt": "微內核（microkernel）是指何種內核？",
          "options": [
            {
              "key": "A",
              "text": "含許多經優化組件"
            },
            {
              "key": "B",
              "text": "載入前壓縮"
            },
            {
              "key": "C",
              "text": "編譯後磁碟檔最小"
            },
            {
              "key": "D",
              "text": "剝離所有非必要組件"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "只在核心保留最必要機制，其餘服務移到使用者空間。",
          "explanation": "微內核追求最小可信核心，而非單純檔案壓縮。",
          "keyPoints": [
            "最小核心"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-6",
          "originalType": "single",
          "originalQuestion": "微內核（microkernel）是指何種內核？",
          "referenceAnswer": "只在核心保留最必要機制，其餘服務移到使用者空間。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "微內核追求最小可信核心，而非單純檔案壓縮。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "最小核心"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "63152ee06030731fe78d3cb6262d8486d9d48dd175b1fc00f9aeb29421b147a9"
          }
        },
        {
          "id": "114-4-7",
          "number": "四-7",
          "type": "single",
          "prompt": "x=[2,3,4,5,6]，print(x[::2]) 輸出？",
          "options": [
            {
              "key": "A",
              "text": "[1,2]"
            },
            {
              "key": "B",
              "text": "[2,4,6]"
            },
            {
              "key": "C",
              "text": "[2,3,4]"
            },
            {
              "key": "D",
              "text": "[3,4]"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "[2,4,6]。",
          "explanation": "step=2，從索引 0 取每隔一個元素。",
          "keyPoints": [
            "slice"
          ],
          "topic": "Python",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-7",
          "originalType": "single",
          "originalQuestion": "x=[2,3,4,5,6]，print(x[::2]) 輸出？",
          "referenceAnswer": "[2,4,6]。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "step=2，從索引 0 取每隔一個元素。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "slice"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "8ecffca97db454166ba458ef5a82039b0668bb32701085b1e9a6af2d8a920bc5"
          }
        },
        {
          "id": "114-4-8",
          "number": "四-8",
          "type": "single",
          "prompt": "x=[10,20,30,40]，print(x[1]) 輸出？",
          "options": [
            {
              "key": "A",
              "text": "10"
            },
            {
              "key": "B",
              "text": "20"
            },
            {
              "key": "C",
              "text": "30"
            },
            {
              "key": "D",
              "text": "40"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "20。",
          "explanation": "Python 索引由 0 開始。",
          "keyPoints": [
            "index"
          ],
          "topic": "Python",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-8",
          "originalType": "single",
          "originalQuestion": "x=[10,20,30,40]，print(x[1]) 輸出？",
          "referenceAnswer": "20。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Python 索引由 0 開始。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "index"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "ebfb17dee803ef77937c5866b648bfbeb2b0b1d135eb5ab02ee03e129fedd84a"
          }
        },
        {
          "id": "114-4-9",
          "number": "四-9",
          "type": "single",
          "prompt": "result=1；for i in range(1,4): result*=i，最後輸出？",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "12"
            },
            {
              "key": "D",
              "text": "24"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "6。",
          "explanation": "range(1,4) 為 1,2,3，乘積 6。",
          "keyPoints": [
            "range"
          ],
          "topic": "Python",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-9",
          "originalType": "single",
          "originalQuestion": "result=1；for i in range(1,4): result*=i，最後輸出？",
          "referenceAnswer": "6。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "range(1,4) 為 1,2,3，乘積 6。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "range"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "96598940432171fb2057447bddfe753b3b78a6a6763f5b05ca799835d41a55b1"
          }
        },
        {
          "id": "114-4-10",
          "number": "四-10",
          "type": "single",
          "prompt": "關聯 P(A,B)={(5,a),(3,b),(7,c)}、Q(C,D)={(x,4),(y,6),(z,5)}、R(E,F)={(m,3),(n,7)}。執行 select Q.C,P.B from P,Q where (P.A=Q.D) and (P.A>R.F) 後取出何值？",
          "options": [
            {
              "key": "A",
              "text": "z,b"
            },
            {
              "key": "B",
              "text": "x,a"
            },
            {
              "key": "C",
              "text": "y,c"
            },
            {
              "key": "D",
              "text": "z,c"
            }
          ],
          "correctOptionKeys": [],
          "modelAnswer": "原題 SQL 無法執行，因 FROM 子句沒有 R，WHERE 卻引用 R.F；即使補成 FROM P,Q,R，符合條件的投影是 (z,a)，也不在選項中。",
          "explanation": "這是原試題瑕疵，不能硬選一個錯誤答案。考場可先寫 SQL error，再補充可能的命題意圖。",
          "keyPoints": [
            "原題瑕疵",
            "R 未出現在 FROM"
          ],
          "topic": "SQL",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-10",
          "originalType": "single",
          "originalQuestion": "關聯 P(A,B)={(5,a),(3,b),(7,c)}、Q(C,D)={(x,4),(y,6),(z,5)}、R(E,F)={(m,3),(n,7)}。執行 select Q.C,P.B from P,Q where (P.A=Q.D) and (P.A>R.F) 後取出何值？",
          "referenceAnswer": "原題 SQL 無法執行，因 FROM 子句沒有 R，WHERE 卻引用 R.F；即使補成 FROM P,Q,R，符合條件的投影是 (z,a)，也不在選項中。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "source_defect",
          "detailedExplanation": "這是原試題瑕疵，不能硬選一個錯誤答案。考場可先寫 SQL error，再補充可能的命題意圖。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "原題瑕疵",
            "R 未出現在 FROM"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": false,
          "issues": [
            "source_defect"
          ],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "3e5a46868c86ad657f768131e062f773fbeef9f5d389d88bd3bcc01bb569e542"
          }
        },
        {
          "id": "114-4-11",
          "number": "四-11",
          "type": "single",
          "prompt": "何類問題最適合使用 Chain-of-Thought？",
          "options": [
            {
              "key": "A",
              "text": "基礎事實題"
            },
            {
              "key": "B",
              "text": "需要邏輯推理或多步運算的題目"
            },
            {
              "key": "C",
              "text": "開放式喜好介紹"
            },
            {
              "key": "D",
              "text": "單字翻譯"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "需要多步推理的問題。",
          "explanation": "CoT 的價值是拆解中間步驟。",
          "keyPoints": [
            "多步推理"
          ],
          "topic": "生成式AI",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-11",
          "originalType": "single",
          "originalQuestion": "何類問題最適合使用 Chain-of-Thought？",
          "referenceAnswer": "需要多步推理的問題。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "CoT 的價值是拆解中間步驟。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "多步推理"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "cb34e40d03fe558e61c23d1d7781f90f954612d7e0a853e15973e4d8dea69410"
          }
        },
        {
          "id": "114-4-12",
          "number": "四-12",
          "type": "single",
          "prompt": "二維陣列索引由 1 開始；A[1,1]=位址1、A[2,3]=位址9、A[3,2]=位址14，A[4,5] 位址？",
          "options": [
            {
              "key": "A",
              "text": "18"
            },
            {
              "key": "B",
              "text": "23"
            },
            {
              "key": "C",
              "text": "28"
            },
            {
              "key": "D",
              "text": "29"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "23。",
          "explanation": "row-major 且元素大小 1、每列 6 個：1+[(4-1)×6+(5-1)]=23。",
          "keyPoints": [
            "row-major"
          ],
          "topic": "資料結構",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-12",
          "originalType": "single",
          "originalQuestion": "二維陣列索引由 1 開始；A[1,1]=位址1、A[2,3]=位址9、A[3,2]=位址14，A[4,5] 位址？",
          "referenceAnswer": "23。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "row-major 且元素大小 1、每列 6 個：1+[(4-1)×6+(5-1)]=23。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "row-major"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b7a0fb5e54855c5edbb5d20c6d3bedf16d9a936374096b70bd033f6d258add48"
          }
        },
        {
          "id": "114-4-13",
          "number": "四-13",
          "type": "single",
          "prompt": "八進制 1702 轉十六進制？",
          "options": [
            {
              "key": "A",
              "text": "322"
            },
            {
              "key": "B",
              "text": "3C2"
            },
            {
              "key": "C",
              "text": "962"
            },
            {
              "key": "D",
              "text": "9C2"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "3C2。",
          "explanation": "1702₈=001 111 000 010₂=0011 1100 0010₂=3C2₁₆。",
          "keyPoints": [
            "八進制轉二進制"
          ],
          "topic": "數系",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-13",
          "originalType": "single",
          "originalQuestion": "八進制 1702 轉十六進制？",
          "referenceAnswer": "3C2。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "1702₈=001 111 000 010₂=0011 1100 0010₂=3C2₁₆。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "八進制轉二進制"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "99948f1a8dd89c2d15d57a0d73243d79f761aaf5e2600f54863e6cce462c6bbd"
          }
        },
        {
          "id": "114-4-14",
          "number": "四-14",
          "type": "single",
          "prompt": "recursion(a)：a==1 回傳2；a<1 回傳0；其餘回傳 recursion(a-2)+recursion(a-4)。print(recursion(11))？",
          "options": [
            {
              "key": "A",
              "text": "0"
            },
            {
              "key": "B",
              "text": "4"
            },
            {
              "key": "C",
              "text": "10"
            },
            {
              "key": "D",
              "text": "16"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "16。",
          "explanation": "f1=2,f3=2,f5=4,f7=6,f9=10,f11=16。",
          "keyPoints": [
            "遞迴展開"
          ],
          "topic": "程式設計",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-14",
          "originalType": "single",
          "originalQuestion": "recursion(a)：a==1 回傳2；a<1 回傳0；其餘回傳 recursion(a-2)+recursion(a-4)。print(recursion(11))？",
          "referenceAnswer": "16。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "f1=2,f3=2,f5=4,f7=6,f9=10,f11=16。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "遞迴展開"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "88a44b0a366a5044c65016b7ba36e036a00f7f52e5b8edffa92e669001def177"
          }
        },
        {
          "id": "114-4-15",
          "number": "四-15",
          "type": "single",
          "prompt": "遮罩 255.255.255.224 的網段最大可用主機數？",
          "options": [
            {
              "key": "A",
              "text": "32"
            },
            {
              "key": "B",
              "text": "30"
            },
            {
              "key": "C",
              "text": "64"
            },
            {
              "key": "D",
              "text": "62"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "30。",
          "explanation": "/27 有 5 個主機位元，共 32 位址，扣網路位址與廣播位址得 30。",
          "keyPoints": [
            "/27"
          ],
          "topic": "網路",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-15",
          "originalType": "single",
          "originalQuestion": "遮罩 255.255.255.224 的網段最大可用主機數？",
          "referenceAnswer": "30。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "/27 有 5 個主機位元，共 32 位址，扣網路位址與廣播位址得 30。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "/27"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "22b799e946e8356ac7b7987b50f2d77e421220bca4df3978c46d832949b36083"
          }
        },
        {
          "id": "114-4-16",
          "number": "四-16",
          "type": "single",
          "prompt": "四程序 burst 分別 P1=6、P2=8、P3=7、P4=3，皆同時到達；SJF 平均等待時間？",
          "options": [
            {
              "key": "A",
              "text": "5ms"
            },
            {
              "key": "B",
              "text": "6ms"
            },
            {
              "key": "C",
              "text": "7ms"
            },
            {
              "key": "D",
              "text": "8ms"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "7 ms。",
          "explanation": "順序 P4,P1,P3,P2；等待 0,3,9,16，平均 28/4=7。",
          "keyPoints": [
            "SJF"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-16",
          "originalType": "single",
          "originalQuestion": "四程序 burst 分別 P1=6、P2=8、P3=7、P4=3，皆同時到達；SJF 平均等待時間？",
          "referenceAnswer": "7 ms。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "順序 P4,P1,P3,P2；等待 0,3,9,16，平均 28/4=7。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "SJF"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "74f668d083639fecc8b32e6d9fec81d84823641ebcccd8001ce289f842b3b9f5"
          }
        },
        {
          "id": "114-4-17",
          "number": "四-17",
          "type": "single",
          "prompt": "若 f=Θ(g)，則 f=O(g)；若 f=Θ(g)，則 f=Ω(g)；若 f=O(g)，則 f=Θ(g)；若 f=Ω(g)，則 f=Θ(g)。哪些正確？",
          "options": [
            {
              "key": "A",
              "text": "a,b"
            },
            {
              "key": "B",
              "text": "c,d"
            },
            {
              "key": "C",
              "text": "a,b,c,d"
            },
            {
              "key": "D",
              "text": "a,c"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "a、b 正確。",
          "explanation": "Θ 同時給出上界 O 與下界 Ω，反向單獨推論不成立。",
          "keyPoints": [
            "Big-O",
            "Theta",
            "Omega"
          ],
          "topic": "演算法",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-17",
          "originalType": "single",
          "originalQuestion": "若 f=Θ(g)，則 f=O(g)；若 f=Θ(g)，則 f=Ω(g)；若 f=O(g)，則 f=Θ(g)；若 f=Ω(g)，則 f=Θ(g)。哪些正確？",
          "referenceAnswer": "a、b 正確。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Θ 同時給出上界 O 與下界 Ω，反向單獨推論不成立。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Big-O",
            "Theta",
            "Omega"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "2f1207748e9d79aba88ad01ab87d8c271f346fb8a4fefe21106e935dcd2e3642"
          }
        },
        {
          "id": "114-4-18",
          "number": "四-18",
          "type": "single",
          "prompt": "何者不是 CPU 的一部分？",
          "options": [
            {
              "key": "A",
              "text": "ALU"
            },
            {
              "key": "B",
              "text": "Control Unit"
            },
            {
              "key": "C",
              "text": "Registers"
            },
            {
              "key": "D",
              "text": "RAM"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "RAM。",
          "explanation": "RAM 是主記憶體；ALU、控制單元與暫存器位於 CPU。",
          "keyPoints": [
            "CPU components"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-18",
          "originalType": "single",
          "originalQuestion": "何者不是 CPU 的一部分？",
          "referenceAnswer": "RAM。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "RAM 是主記憶體；ALU、控制單元與暫存器位於 CPU。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "CPU components"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "1c48d22e07f9197530872b52ff643667c36679d1814be43e0b8b5e2550c4bb0e"
          }
        },
        {
          "id": "114-4-19",
          "number": "四-19",
          "type": "single",
          "prompt": "ALU 的功能？",
          "options": [
            {
              "key": "A",
              "text": "儲存資料"
            },
            {
              "key": "B",
              "text": "執行算術和邏輯運算"
            },
            {
              "key": "C",
              "text": "讓使用者輸入資料"
            },
            {
              "key": "D",
              "text": "存放下一個指令位址"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "執行算術與邏輯運算。",
          "explanation": "下一指令位址通常由 PC 暫存器保存。",
          "keyPoints": [
            "ALU"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-19",
          "originalType": "single",
          "originalQuestion": "ALU 的功能？",
          "referenceAnswer": "執行算術與邏輯運算。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "下一指令位址通常由 PC 暫存器保存。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "ALU"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "e0eb69b0ccd55a852274fbb10d297d6b10b807ca8138991f63d039713e52e839"
          }
        },
        {
          "id": "114-4-20",
          "number": "四-20",
          "type": "single",
          "prompt": "Python 通常利用何種方式將程式轉成機器可執行形式？",
          "options": [
            {
              "key": "A",
              "text": "Assembler"
            },
            {
              "key": "B",
              "text": "Translator"
            },
            {
              "key": "C",
              "text": "Compiler"
            },
            {
              "key": "D",
              "text": "Interpreter"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "Interpreter。",
          "explanation": "入門語境下 Python 被視為直譯式語言；實作通常先編譯為 bytecode 再由 VM 執行。",
          "keyPoints": [
            "直譯"
          ],
          "topic": "程式語言",
          "points": 3,
          "examYear": 114,
          "originalNumber": "四-20",
          "originalType": "single",
          "originalQuestion": "Python 通常利用何種方式將程式轉成機器可執行形式？",
          "referenceAnswer": "Interpreter。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "入門語境下 Python 被視為直譯式語言；實作通常先編譯為 bytecode 再由 VM 執行。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "直譯"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "114碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/114_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "500d959e583ac1a63e107ac78136457f45c4d5e06fdfe4c2dd13ebb355b22a28"
          }
        }
      ]
    },
    {
      "year": 113,
      "title": "113學年度 計算機概論",
      "sourcePath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "113-1-1",
          "number": "一-1",
          "type": "short",
          "prompt": "解釋作業系統的 Belady anomaly。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "在某些非 stack 型分頁替換演算法（典型為 FIFO）中，增加實體 frame 反而造成更多 page faults 的反直覺現象。LRU、Optimal 等 stack algorithm 不會發生。",
          "explanation": "可用經典參考串 1,2,3,4,1,2,5,1,2,3,4,5 說明 FIFO 3 frame 比 4 frame 少 fault。",
          "keyPoints": [
            "FIFO",
            "frame 增加但缺頁更多"
          ],
          "topic": "作業系統",
          "points": 2,
          "examYear": 113,
          "originalNumber": "一-1",
          "originalType": "short",
          "originalQuestion": "解釋作業系統的 Belady anomaly。",
          "referenceAnswer": "在某些非 stack 型分頁替換演算法（典型為 FIFO）中，增加實體 frame 反而造成更多 page faults 的反直覺現象。LRU、Optimal 等 stack algorithm 不會發生。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "可用經典參考串 1,2,3,4,1,2,5,1,2,3,4,5 說明 FIFO 3 frame 比 4 frame 少 fault。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "FIFO",
            "frame 增加但缺頁更多"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "109b3f3735b5403dea853d1578da32c4da4422758436f33ba8df35e5d1993435"
          }
        },
        {
          "id": "113-1-2",
          "number": "一-2",
          "type": "short",
          "prompt": "簡述 deadlock 的四個必要條件。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "互斥（資源一次僅一程序使用）、占有且等待（持有資源又等其他資源）、不可搶占（資源只能自願釋放）、循環等待（程序形成資源等待環）。四者必須同時成立。",
          "explanation": "破壞任一條件即可預防死結。",
          "keyPoints": [
            "mutual exclusion",
            "hold and wait",
            "no preemption",
            "circular wait"
          ],
          "topic": "作業系統",
          "points": 2,
          "examYear": 113,
          "originalNumber": "一-2",
          "originalType": "short",
          "originalQuestion": "簡述 deadlock 的四個必要條件。",
          "referenceAnswer": "互斥（資源一次僅一程序使用）、占有且等待（持有資源又等其他資源）、不可搶占（資源只能自願釋放）、循環等待（程序形成資源等待環）。四者必須同時成立。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "破壞任一條件即可預防死結。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "mutual exclusion",
            "hold and wait",
            "no preemption",
            "circular wait"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6f118ed82d00e42a798deeaeb9e757c5b06a903b9484c0b518dbd785cf248fc2"
          }
        },
        {
          "id": "113-1-3",
          "number": "一-3",
          "type": "short",
          "prompt": "說明關聯資料庫第三正規化（3NF）的條件。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "關係先滿足 2NF，且非鍵屬性不得透過另一非鍵屬性傳遞依賴候選鍵。正式說法：對每個非平凡 FD X→A，X 是超鍵，或 A 是某候選鍵的主屬性。",
          "explanation": "考場常寫「無非鍵對鍵的傳遞相依」即可得核心分。",
          "keyPoints": [
            "2NF",
            "無傳遞相依"
          ],
          "topic": "資料庫",
          "points": 2,
          "examYear": 113,
          "originalNumber": "一-3",
          "originalType": "short",
          "originalQuestion": "說明關聯資料庫第三正規化（3NF）的條件。",
          "referenceAnswer": "關係先滿足 2NF，且非鍵屬性不得透過另一非鍵屬性傳遞依賴候選鍵。正式說法：對每個非平凡 FD X→A，X 是超鍵，或 A 是某候選鍵的主屬性。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "考場常寫「無非鍵對鍵的傳遞相依」即可得核心分。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "2NF",
            "無傳遞相依"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "9e695ad30fed31faa96ee83f7993cf606eeb3590dbdb032f55c0ad25a854f915"
          }
        },
        {
          "id": "113-2-1",
          "number": "二-1",
          "type": "short",
          "prompt": "解釋 Prompt engineer。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Prompt engineer 是針對生成式 AI 設計、測試與迭代提示的人員/工作，透過角色、背景、任務、限制、範例、輸出格式及評測，使模型輸出更正確、可控與安全。",
          "explanation": "不要只翻成「提示工程師」，須寫出設計、評測、迭代。",
          "keyPoints": [
            "提示設計",
            "評測迭代"
          ],
          "topic": "生成式AI",
          "points": 2,
          "examYear": 113,
          "originalNumber": "二-1",
          "originalType": "short",
          "originalQuestion": "解釋 Prompt engineer。",
          "referenceAnswer": "Prompt engineer 是針對生成式 AI 設計、測試與迭代提示的人員/工作，透過角色、背景、任務、限制、範例、輸出格式及評測，使模型輸出更正確、可控與安全。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "不要只翻成「提示工程師」，須寫出設計、評測、迭代。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "提示設計",
            "評測迭代"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "baa976f27806911fadb5afbfc81a103d110a5fb6d4bfc32edd3d08c59b700fa5"
          }
        },
        {
          "id": "113-2-2",
          "number": "二-2",
          "type": "essay",
          "prompt": "從資訊搜尋與尋求觀點，說明生成式 AI/ChatGPT 對實體與數位圖書館、博物館或科學館學習可提供的幫助與服務（至少 250 字）。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "可從「找得到、看得懂、能延伸、可創作」設計服務。讀者以自然語言提問後，系統先檢索館藏目錄、數位典藏與研究資料，再由模型整理摘要、比較觀點並附館藏連結與引用，支援跨語言查詢與閱讀難度調整。到館時，可依位置、年齡與時間產生個人化參觀路線，以語音或多模態方式解說展品，並透過蘇格拉底式提問、測驗與情境故事促進主動學習。館員可用它產生主題書單初稿、metadata 建議、FAQ 與無障礙替代文字，但最終仍由專業人員審核。系統應採 RAG 連接權威館藏，清楚區分事實與推測、顯示來源與不確定性，並處理著作權、個資、偏誤、兒少安全與數位落差。成效可用查全率、任務完成率、學習前後測與使用者滿意度評估。",
          "explanation": "高分架構：服務情境、技術流程、學習價值、風險治理、成效評估。",
          "keyPoints": [
            "自然語言檢索",
            "RAG與引用",
            "個人化導覽",
            "無障礙",
            "館員審核"
          ],
          "topic": "數位圖書館與生成式AI",
          "points": 10,
          "examYear": 113,
          "originalNumber": "二-2",
          "originalType": "essay",
          "originalQuestion": "從資訊搜尋與尋求觀點，說明生成式 AI/ChatGPT 對實體與數位圖書館、博物館或科學館學習可提供的幫助與服務（至少 250 字）。",
          "referenceAnswer": "可從「找得到、看得懂、能延伸、可創作」設計服務。讀者以自然語言提問後，系統先檢索館藏目錄、數位典藏與研究資料，再由模型整理摘要、比較觀點並附館藏連結與引用，支援跨語言查詢與閱讀難度調整。到館時，可依位置、年齡與時間產生個人化參觀路線，以語音或多模態方式解說展品，並透過蘇格拉底式提問、測驗與情境故事促進主動學習。館員可用它產生主題書單初稿、metadata 建議、FAQ 與無障礙替代文字，但最終仍由專業人員審核。系統應採 RAG 連接權威館藏，清楚區分事實與推測、顯示來源與不確定性，並處理著作權、個資、偏誤、兒少安全與數位落差。成效可用查全率、任務完成率、學習前後測與使用者滿意度評估。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "高分架構：服務情境、技術流程、學習價值、風險治理、成效評估。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "自然語言檢索",
            "RAG與引用",
            "個人化導覽",
            "無障礙",
            "館員審核"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "7b570327c47363157d05a2e9d99ee7b1f2cb527916fdf22d98fed7d8c854b5f1"
          }
        },
        {
          "id": "113-3-1",
          "number": "三-1",
          "type": "true_false",
          "prompt": "資料探勘中的決策樹屬於監督式學習？",
          "options": [
            {
              "key": "T",
              "text": "是"
            },
            {
              "key": "F",
              "text": "否"
            }
          ],
          "correctOptionKeys": [
            "T"
          ],
          "modelAnswer": "是。",
          "explanation": "訓練資料含類別/目標標籤，樹學習分割規則以預測標籤。",
          "keyPoints": [
            "監督式分類"
          ],
          "topic": "資料探勘",
          "points": 1,
          "examYear": 113,
          "originalNumber": "三-1",
          "originalType": "true_false",
          "originalQuestion": "資料探勘中的決策樹屬於監督式學習？",
          "referenceAnswer": "是。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "訓練資料含類別/目標標籤，樹學習分割規則以預測標籤。",
          "incorrectOptionReasons": [
            {
              "optionKey": "F",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "監督式分類"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:true_false=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "aa8adf0f0c3d0a0f8d8b47f00c16d764d39df30c4fd9faa950f0a947176bc375"
          }
        },
        {
          "id": "113-3-2",
          "number": "三-2",
          "type": "calculation",
          "prompt": "依題圖的年齡 X、收入 Y 與信用標籤，以及圖中分割線，寫出對應決策樹。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "一個等價樹為：根節點 Age<35？是→葉節點；否→判斷 Income≥75？是→葉節點；否→判斷 Age<50？是→葉節點；否→判斷 Income<25？是→葉節點；否→葉節點。各葉的預測類別用該區域多數決。",
          "explanation": "樹的先後順序可有等價表示，重點是重現圖中的垂直/水平切割。",
          "keyPoints": [
            "Age 35",
            "Income 75",
            "Age 50",
            "Income 25"
          ],
          "topic": "資料探勘",
          "points": 3,
          "examYear": 113,
          "originalNumber": "三-2",
          "originalType": "calculation",
          "originalQuestion": "依題圖的年齡 X、收入 Y 與信用標籤，以及圖中分割線，寫出對應決策樹。",
          "referenceAnswer": "一個等價樹為：根節點 Age<35？是→葉節點；否→判斷 Income≥75？是→葉節點；否→判斷 Age<50？是→葉節點；否→判斷 Income<25？是→葉節點；否→葉節點。各葉的預測類別用該區域多數決。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "樹的先後順序可有等價表示，重點是重現圖中的垂直/水平切割。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Age 35",
            "Income 75",
            "Age 50",
            "Income 25"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "72d9779aaead216041341d73190941410ed4ed4563a65e7fbe1772bfc8a62549"
          }
        },
        {
          "id": "113-3-3",
          "number": "三-3",
          "type": "calculation",
          "prompt": "依題圖，在決策樹每個葉節點標示信用不良數目。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "依上述由左到右/上到下的葉節點：Age<35 為 3；Age≥35 且 Income≥75 為 3；35≤Age<50 且 Income<75 為 2；Age≥50 且 25≤Income<75 為 1；Age≥50 且 Income<25 為 3。",
          "explanation": "逐區數黑色三角形；邊界點依題圖切線所在側判定。",
          "keyPoints": [
            "葉節點計數"
          ],
          "topic": "資料探勘",
          "points": 6,
          "examYear": 113,
          "originalNumber": "三-3",
          "originalType": "calculation",
          "originalQuestion": "依題圖，在決策樹每個葉節點標示信用不良數目。",
          "referenceAnswer": "依上述由左到右/上到下的葉節點：Age<35 為 3；Age≥35 且 Income≥75 為 3；35≤Age<50 且 Income<75 為 2；Age≥50 且 25≤Income<75 為 1；Age≥50 且 Income<25 為 3。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "逐區數黑色三角形；邊界點依題圖切線所在側判定。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "葉節點計數"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "5b3e635ec32721e4351c70ad9afcfd2611a221a3981de3064a5607dd0e99d234"
          }
        },
        {
          "id": "113-3-4",
          "number": "三-4",
          "type": "short",
          "prompt": "寫出決策樹中預測信用良好之正確率為 80% 的規則。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "若 Age≥50 且 25≤Income<75（收入單位千元），則預測信用良好。該葉有 4 個信用良好、1 個信用不良，正確率 4/5=80%。",
          "explanation": "規則必須對應單一根到葉路徑。",
          "keyPoints": [
            "4/5=80%"
          ],
          "topic": "資料探勘",
          "points": 2,
          "examYear": 113,
          "originalNumber": "三-4",
          "originalType": "short",
          "originalQuestion": "寫出決策樹中預測信用良好之正確率為 80% 的規則。",
          "referenceAnswer": "若 Age≥50 且 25≤Income<75（收入單位千元），則預測信用良好。該葉有 4 個信用良好、1 個信用不良，正確率 4/5=80%。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "規則必須對應單一根到葉路徑。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "4/5=80%"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "cfdfbfa8fe8e60c5b2264eae756286b2e3aff03203090d188f573865324ddf32"
          }
        },
        {
          "id": "113-4-1",
          "number": "四-1",
          "type": "short",
          "prompt": "在 Linux 或 Windows 列出命令：查看硬碟剩餘空間、系統使用者、修改自己密碼、查詢 web.ntnu.edu.tw 是否上線。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Linux：df -h；getent passwd（或 cut -d: -f1 /etc/passwd）；passwd；ping web.ntnu.edu.tw（若要確認 Web 服務可用 curl -I https://web.ntnu.edu.tw）。Windows 可用 Get-PSDrive -PSProvider FileSystem、net user、net user %USERNAME% *、ping/curl。",
          "explanation": "ping 只證明 ICMP 可達，不保證 HTTP 服務正常；curl -I 更貼近「網站上線」。",
          "keyPoints": [
            "df -h",
            "getent passwd",
            "passwd",
            "ping/curl"
          ],
          "topic": "作業系統",
          "points": 10,
          "examYear": 113,
          "originalNumber": "四-1",
          "originalType": "short",
          "originalQuestion": "在 Linux 或 Windows 列出命令：查看硬碟剩餘空間、系統使用者、修改自己密碼、查詢 web.ntnu.edu.tw 是否上線。",
          "referenceAnswer": "Linux：df -h；getent passwd（或 cut -d: -f1 /etc/passwd）；passwd；ping web.ntnu.edu.tw（若要確認 Web 服務可用 curl -I https://web.ntnu.edu.tw）。Windows 可用 Get-PSDrive -PSProvider FileSystem、net user、net user %USERNAME% *、ping/curl。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "ping 只證明 ICMP 可達，不保證 HTTP 服務正常；curl -I 更貼近「網站上線」。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "df -h",
            "getent passwd",
            "passwd",
            "ping/curl"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "2a6dc65e1fcb6ba155514fd9d799d425b678ae559bc13d5340c7fd458d6f9d6a"
          }
        },
        {
          "id": "113-4-2",
          "number": "四-2",
          "type": "short",
          "prompt": "用簡單 Python 範例說明全域變數、局部變數與變數生命週期。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "例如 x=10 定義在模組層級，是全域變數，通常自模組載入到程式結束存在。def f(): y=20; return x+y 中 y 是局部變數，呼叫 f 時建立、函式返回後失去作用域；x 可在函式內讀取，若要重新賦值需 global x。物件實際何時釋放還取決於是否仍有參照與垃圾回收。",
          "explanation": "作用域決定「哪裡可見」，生命週期決定「何時存在」，兩者不要混為一談。",
          "keyPoints": [
            "global",
            "local",
            "scope",
            "lifetime"
          ],
          "topic": "Python",
          "points": 6,
          "examYear": 113,
          "originalNumber": "四-2",
          "originalType": "short",
          "originalQuestion": "用簡單 Python 範例說明全域變數、局部變數與變數生命週期。",
          "referenceAnswer": "例如 x=10 定義在模組層級，是全域變數，通常自模組載入到程式結束存在。def f(): y=20; return x+y 中 y 是局部變數，呼叫 f 時建立、函式返回後失去作用域；x 可在函式內讀取，若要重新賦值需 global x。物件實際何時釋放還取決於是否仍有參照與垃圾回收。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "作用域決定「哪裡可見」，生命週期決定「何時存在」，兩者不要混為一談。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "global",
            "local",
            "scope",
            "lifetime"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "38e01ed8252211b22f63872fa082fc27f0c950cd8ef9740036257e892a8f492e"
          }
        },
        {
          "id": "113-4-3",
          "number": "四-3",
          "type": "short",
          "prompt": "100 位學生的 English、Math、Chinese 成績，以 JSON 格式列出使用 List、Dict 的大致長相。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "可用 List 包住 100 個學生 Dict：[{\"student_id\":1,\"scores\":{\"English\":85,\"Math\":92,\"Chinese\":88}}, {\"student_id\":2,\"scores\":{...}}, ...]。List 表示多筆同類記錄，Dict 以鍵值對表示學生欄位與三科成績。",
          "explanation": "JSON 物件對應 Dict、陣列對應 List；不應寫 Python tuple 或單引號。",
          "keyPoints": [
            "JSON array",
            "object",
            "nested scores"
          ],
          "topic": "資料格式",
          "points": 6,
          "examYear": 113,
          "originalNumber": "四-3",
          "originalType": "short",
          "originalQuestion": "100 位學生的 English、Math、Chinese 成績，以 JSON 格式列出使用 List、Dict 的大致長相。",
          "referenceAnswer": "可用 List 包住 100 個學生 Dict：[{\"student_id\":1,\"scores\":{\"English\":85,\"Math\":92,\"Chinese\":88}}, {\"student_id\":2,\"scores\":{...}}, ...]。List 表示多筆同類記錄，Dict 以鍵值對表示學生欄位與三科成績。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "JSON 物件對應 Dict、陣列對應 List；不應寫 Python tuple 或單引號。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "JSON array",
            "object",
            "nested scores"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "e348cb91ae0bb37e9e5c10ac974c59589448488b77b07be7cda0b74c37a4c225"
          }
        },
        {
          "id": "113-4-4",
          "number": "四-4",
          "type": "short",
          "prompt": "將題目中含 StuID、StuName、Class、Room、Teacher、TeacherID 的重複欄位表拆成 3 表，並用 SQL 列出全部教師及修某課（如 BCC）的學生。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "可拆為 Student(StuID PK,StuName)、Teacher(TeacherID PK,TeacherName)、Enrollment(StuID FK,ClassName,Room,TeacherID FK, PK(StuID,ClassName))。全部教師：SELECT TeacherID,TeacherName FROM Teacher; 修 BCC 學生：SELECT DISTINCT s.StuID,s.StuName FROM Student s JOIN Enrollment e ON e.StuID=s.StuID WHERE e.ClassName='BCC';。若同課可能多班，應另設 Class 表；題目限制 3 表時以上是合理拆法。",
          "explanation": "消除 Class1/Class2 重複群組，讓一門選課變成一列。",
          "keyPoints": [
            "1NF",
            "三表",
            "JOIN"
          ],
          "topic": "資料庫",
          "points": 10,
          "examYear": 113,
          "originalNumber": "四-4",
          "originalType": "short",
          "originalQuestion": "將題目中含 StuID、StuName、Class、Room、Teacher、TeacherID 的重複欄位表拆成 3 表，並用 SQL 列出全部教師及修某課（如 BCC）的學生。",
          "referenceAnswer": "可拆為 Student(StuID PK,StuName)、Teacher(TeacherID PK,TeacherName)、Enrollment(StuID FK,ClassName,Room,TeacherID FK, PK(StuID,ClassName))。全部教師：SELECT TeacherID,TeacherName FROM Teacher; 修 BCC 學生：SELECT DISTINCT s.StuID,s.StuName FROM Student s JOIN Enrollment e ON e.StuID=s.StuID WHERE e.ClassName='BCC';。若同課可能多班，應另設 Class 表；題目限制 3 表時以上是合理拆法。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "消除 Class1/Class2 重複群組，讓一門選課變成一列。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "1NF",
            "三表",
            "JOIN"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "0bddf79aa1fbb376d7a179023692219acbd5e14ed55c98d1929306fdc9d5f43c"
          }
        },
        {
          "id": "113-5",
          "number": "五",
          "type": "essay",
          "prompt": "固定答案 A=42、範圍 1–100；寫猜數字程式：猜太小輸入1、太大輸入2，猜中結束並輸出猜測次數。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Python 範例：A=42; low,high,count=1,100,0; while low<=high: guess=(low+high)//2; count+=1; print(guess); if guess==A: break; feedback=int(input('1太小、2太大: ')); if feedback==1: low=guess+1; elif feedback==2: high=guess-1; else: print('輸入錯誤'); count-=1; print('猜測次數',count)。",
          "explanation": "雖可線性猜測，二分搜尋最多約 7 次，且要正確更新上下界與計數。",
          "keyPoints": [
            "binary search",
            "輸入驗證",
            "計數"
          ],
          "topic": "程式設計",
          "points": 10,
          "examYear": 113,
          "originalNumber": "五",
          "originalType": "essay",
          "originalQuestion": "固定答案 A=42、範圍 1–100；寫猜數字程式：猜太小輸入1、太大輸入2，猜中結束並輸出猜測次數。",
          "referenceAnswer": "Python 範例：A=42; low,high,count=1,100,0; while low<=high: guess=(low+high)//2; count+=1; print(guess); if guess==A: break; feedback=int(input('1太小、2太大: ')); if feedback==1: low=guess+1; elif feedback==2: high=guess-1; else: print('輸入錯誤'); count-=1; print('猜測次數',count)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "雖可線性猜測，二分搜尋最多約 7 次，且要正確更新上下界與計數。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "binary search",
            "輸入驗證",
            "計數"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "2e5552f1a621d5999e41b5533b0fed149ff51bff4c075778f050be17494d08ca"
          }
        },
        {
          "id": "113-6-1",
          "number": "六-1",
          "type": "single",
          "prompt": "何者較不是關聯式資料庫系統？",
          "options": [
            {
              "key": "A",
              "text": "SQLite"
            },
            {
              "key": "B",
              "text": "MySQL"
            },
            {
              "key": "C",
              "text": "NoSQL"
            },
            {
              "key": "D",
              "text": "MariaDB"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "NoSQL。",
          "explanation": "NoSQL 是非關聯式資料模型的總稱。",
          "keyPoints": [
            "RDBMS"
          ],
          "topic": "資料庫",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-1",
          "originalType": "single",
          "originalQuestion": "何者較不是關聯式資料庫系統？",
          "referenceAnswer": "NoSQL。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "NoSQL 是非關聯式資料模型的總稱。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "RDBMS"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "88a4cdde291a76e51628958edc8f40b766f1bcdeda08334637f5a61d584930bb"
          }
        },
        {
          "id": "113-6-2",
          "number": "六-2",
          "type": "single",
          "prompt": "何者不是在伺服器端執行的程式環境或架構？",
          "options": [
            {
              "key": "A",
              "text": "Flask"
            },
            {
              "key": "B",
              "text": "Angular"
            },
            {
              "key": "C",
              "text": "Node.js"
            },
            {
              "key": "D",
              "text": "Nginx"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "Angular。",
          "explanation": "Angular 主要在瀏覽器執行；Flask/Node.js/Nginx 皆常部署於伺服器端。",
          "keyPoints": [
            "client-side"
          ],
          "topic": "Web",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-2",
          "originalType": "single",
          "originalQuestion": "何者不是在伺服器端執行的程式環境或架構？",
          "referenceAnswer": "Angular。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Angular 主要在瀏覽器執行；Flask/Node.js/Nginx 皆常部署於伺服器端。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "client-side"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "98b6fb37768b9d298da403628effa925372a6fc49d4e1fd28b07b1510ae4d2ae"
          }
        },
        {
          "id": "113-6-3",
          "number": "六-3",
          "type": "single",
          "prompt": "何者不是網路通訊協定？",
          "options": [
            {
              "key": "A",
              "text": "Unix shell"
            },
            {
              "key": "B",
              "text": "telnet"
            },
            {
              "key": "C",
              "text": "FTP"
            },
            {
              "key": "D",
              "text": "HTTP"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "Unix shell。",
          "explanation": "shell 是命令直譯環境；其餘是應用層協定。",
          "keyPoints": [
            "protocol"
          ],
          "topic": "網路",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-3",
          "originalType": "single",
          "originalQuestion": "何者不是網路通訊協定？",
          "referenceAnswer": "Unix shell。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "shell 是命令直譯環境；其餘是應用層協定。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "protocol"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "913fb450e61c0eaa2175c28ac0a6bf1b09d05abaf7f14d614891b60739f092e4"
          }
        },
        {
          "id": "113-6-4",
          "number": "六-4",
          "type": "single",
          "prompt": "依序執行 L1=[1,2]; L2=[L1,3]; L1=[4]，最後 L2 為何？",
          "options": [
            {
              "key": "A",
              "text": "[[1,2],3]"
            },
            {
              "key": "B",
              "text": "[[4],3]"
            },
            {
              "key": "C",
              "text": "[L1,3]"
            },
            {
              "key": "D",
              "text": "以上皆非"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "[[1,2],3]。",
          "explanation": "L2 保留原 list 物件參照；L1=[4] 是重新綁定，沒有修改原 list。",
          "keyPoints": [
            "object reference",
            "rebinding"
          ],
          "topic": "Python",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-4",
          "originalType": "single",
          "originalQuestion": "依序執行 L1=[1,2]; L2=[L1,3]; L1=[4]，最後 L2 為何？",
          "referenceAnswer": "[[1,2],3]。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "L2 保留原 list 物件參照；L1=[4] 是重新綁定，沒有修改原 list。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "object reference",
            "rebinding"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "09fdd48631d186af74152d876c69a3f23306f2b3984062121feb7b11b77d04d9"
          }
        },
        {
          "id": "113-6-5",
          "number": "六-5",
          "type": "single",
          "prompt": "位元串 11011001 循環左移 2 次的結果？",
          "options": [
            {
              "key": "A",
              "text": "01100000"
            },
            {
              "key": "B",
              "text": "01100111"
            },
            {
              "key": "C",
              "text": "01110110"
            },
            {
              "key": "D",
              "text": "10110110"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "01100111。",
          "explanation": "左移兩位並把移出的 11 接回右端。",
          "keyPoints": [
            "rotate left"
          ],
          "topic": "計算機組織",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-5",
          "originalType": "single",
          "originalQuestion": "位元串 11011001 循環左移 2 次的結果？",
          "referenceAnswer": "01100111。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "左移兩位並把移出的 11 接回右端。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "rotate left"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "af3cbb6e6b476ed14b705115367a6408b5c0093dca0b7e246567d399acf67f96"
          }
        },
        {
          "id": "113-6-6",
          "number": "六-6",
          "type": "single",
          "prompt": "關於影像媒體何者錯誤？",
          "options": [
            {
              "key": "A",
              "text": "向量圖用角度、座標、距離等參數表示圖形"
            },
            {
              "key": "B",
              "text": "向量式繪圖影像較容易失真，但空間小、處理快"
            },
            {
              "key": "C",
              "text": "點陣圖與向量圖屬靜態影像"
            },
            {
              "key": "D",
              "text": "點陣圖適合精細細節的複雜影像"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B 錯誤。",
          "explanation": "向量圖可依數學描述縮放，通常不易因放大而失真。",
          "keyPoints": [
            "vector graphics"
          ],
          "topic": "多媒體",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-6",
          "originalType": "single",
          "originalQuestion": "關於影像媒體何者錯誤？",
          "referenceAnswer": "B 錯誤。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "向量圖可依數學描述縮放，通常不易因放大而失真。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "vector graphics"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c03d2b1f04739f7b7f634fd70abe2fc1a6e6e6700d12c32d27ee8d0eeab6d987"
          }
        },
        {
          "id": "113-6-7",
          "number": "六-7",
          "type": "single",
          "prompt": "8 位元二補數 (11000010)₂+(11111110)₂ 的結果？",
          "options": [
            {
              "key": "A",
              "text": "64"
            },
            {
              "key": "B",
              "text": "-63"
            },
            {
              "key": "C",
              "text": "-128"
            },
            {
              "key": "D",
              "text": "-64"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "-64。",
          "explanation": "11000010=-62，11111110=-2，相加=-64，位元結果 11000000。",
          "keyPoints": [
            "two's complement"
          ],
          "topic": "數系",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-7",
          "originalType": "single",
          "originalQuestion": "8 位元二補數 (11000010)₂+(11111110)₂ 的結果？",
          "referenceAnswer": "-64。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "11000010=-62，11111110=-2，相加=-64，位元結果 11000000。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "two's complement"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f0e80ef46e4ec779bee964bce372626ad8e7a96d106ef62a5e553c1be608f91d"
          }
        },
        {
          "id": "113-6-8",
          "number": "六-8",
          "type": "single",
          "prompt": "最普及且僅需 7 bits 儲存一符號的編碼？",
          "options": [
            {
              "key": "A",
              "text": "ASCII"
            },
            {
              "key": "B",
              "text": "EBCDIC"
            },
            {
              "key": "C",
              "text": "Unicode"
            },
            {
              "key": "D",
              "text": "Big5"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "ASCII。",
          "explanation": "標準 ASCII 為 7-bit、128 個碼位。",
          "keyPoints": [
            "ASCII"
          ],
          "topic": "資料表示",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-8",
          "originalType": "single",
          "originalQuestion": "最普及且僅需 7 bits 儲存一符號的編碼？",
          "referenceAnswer": "ASCII。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "標準 ASCII 為 7-bit、128 個碼位。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "ASCII"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "ce5c3f7e0f42cf830424ae6c08284a2812c7d43c40e87629ba0b5de19fc2a58f"
          }
        },
        {
          "id": "113-6-9",
          "number": "六-9",
          "type": "single",
          "prompt": "檢索到 100 篇，其中相關 30 篇，Precision 為多少？",
          "options": [
            {
              "key": "A",
              "text": "15%"
            },
            {
              "key": "B",
              "text": "25%"
            },
            {
              "key": "C",
              "text": "30%"
            },
            {
              "key": "D",
              "text": "50%"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "30%。",
          "explanation": "Precision=相關且被取回/全部被取回=30/100。",
          "keyPoints": [
            "precision"
          ],
          "topic": "資訊檢索",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-9",
          "originalType": "single",
          "originalQuestion": "檢索到 100 篇，其中相關 30 篇，Precision 為多少？",
          "referenceAnswer": "30%。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Precision=相關且被取回/全部被取回=30/100。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "precision"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c064a63d07bf4bc876114836c30d11d2c3bae8ab070078e45f4ae343f0d7e505"
          }
        },
        {
          "id": "113-6-10",
          "number": "六-10",
          "type": "single",
          "prompt": "OSI 哪一層負責網路位址與路由？",
          "options": [
            {
              "key": "A",
              "text": "Transport"
            },
            {
              "key": "B",
              "text": "Data Link"
            },
            {
              "key": "C",
              "text": "Network"
            },
            {
              "key": "D",
              "text": "Application"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "Network Layer。",
          "explanation": "IP 定址與路由屬網路層。",
          "keyPoints": [
            "OSI L3"
          ],
          "topic": "網路",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-10",
          "originalType": "single",
          "originalQuestion": "OSI 哪一層負責網路位址與路由？",
          "referenceAnswer": "Network Layer。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "IP 定址與路由屬網路層。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "OSI L3"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "4f6f742a23aaf3b5ae3dbb50f1b166b592a141fe719456ba7ba38a3a7fbed459"
          }
        },
        {
          "id": "113-6-11",
          "number": "六-11",
          "type": "single",
          "prompt": "關於 CPU pipelining，何者最符合其效果？",
          "options": [
            {
              "key": "A",
              "text": "指令從擷取至完成平均更長"
            },
            {
              "key": "B",
              "text": "降低 CPU 線路大小"
            },
            {
              "key": "C",
              "text": "允許任意次序執行"
            },
            {
              "key": "D",
              "text": "減少每個指令的平均執行時間"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "依命題意圖選 D：管線化提升指令吞吐率，穩態下平均每完成一指令的間隔縮短。",
          "explanation": "嚴格說單一指令 latency 不一定縮短，主要改善 throughput；考試常以「平均執行時間」表述。",
          "keyPoints": [
            "throughput",
            "命題用語"
          ],
          "topic": "計算機組織",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-11",
          "originalType": "single",
          "originalQuestion": "關於 CPU pipelining，何者最符合其效果？",
          "referenceAnswer": "依命題意圖選 D：管線化提升指令吞吐率，穩態下平均每完成一指令的間隔縮短。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "嚴格說單一指令 latency 不一定縮短，主要改善 throughput；考試常以「平均執行時間」表述。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "throughput",
            "命題用語"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "489e62e8075ec87dc4e99d63af2ed0342ad42f1d4370d6812693c221fb8f06c8"
          }
        },
        {
          "id": "113-6-12",
          "number": "六-12",
          "type": "single",
          "prompt": "numbers=[1,2,3,4]；map(lambda x:x**2,numbers) 轉 list 後輸出？",
          "options": [
            {
              "key": "A",
              "text": "[1,2,3,4]"
            },
            {
              "key": "B",
              "text": "[3,5,7,6]"
            },
            {
              "key": "C",
              "text": "[2,4,6,8]"
            },
            {
              "key": "D",
              "text": "[1,4,9,16]"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "[1,4,9,16]。",
          "explanation": "lambda 對每個元素平方。",
          "keyPoints": [
            "map",
            "lambda"
          ],
          "topic": "Python",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-12",
          "originalType": "single",
          "originalQuestion": "numbers=[1,2,3,4]；map(lambda x:x**2,numbers) 轉 list 後輸出？",
          "referenceAnswer": "[1,4,9,16]。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "lambda 對每個元素平方。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "map",
            "lambda"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "3d83d6308b17fe2d78bc1ccf0c7252ff94904f2586d73df32a8562f287ee8a74"
          }
        },
        {
          "id": "113-6-13",
          "number": "六-13",
          "type": "single",
          "prompt": "FCFS：P1(到達0,burst10)、P2(1,6)、P3(2,3)、P4(3,8)，平均等待時間？",
          "options": [
            {
              "key": "A",
              "text": "9"
            },
            {
              "key": "B",
              "text": "9.5"
            },
            {
              "key": "C",
              "text": "11"
            },
            {
              "key": "D",
              "text": "9.75"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "9.75。",
          "explanation": "等待時間 0、9、14、16；平均 39/4=9.75。",
          "keyPoints": [
            "FCFS"
          ],
          "topic": "作業系統",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-13",
          "originalType": "single",
          "originalQuestion": "FCFS：P1(到達0,burst10)、P2(1,6)、P3(2,3)、P4(3,8)，平均等待時間？",
          "referenceAnswer": "9.75。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "等待時間 0、9、14、16；平均 39/4=9.75。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "FCFS"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "452c70d3cd6ef83fe46d3120e2207a7f32b14b06f1cef1453cc0b905949eee4b"
          }
        },
        {
          "id": "113-6-14",
          "number": "六-14",
          "type": "single",
          "prompt": "由 CPU 產生的位址稱為？",
          "options": [
            {
              "key": "A",
              "text": "physical address"
            },
            {
              "key": "B",
              "text": "logical address"
            },
            {
              "key": "C",
              "text": "post relocation register address"
            },
            {
              "key": "D",
              "text": "MMU generated address"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "logical address。",
          "explanation": "CPU 產生邏輯/虛擬位址，MMU 轉換為實體位址。",
          "keyPoints": [
            "logical address"
          ],
          "topic": "作業系統",
          "points": 2,
          "examYear": 113,
          "originalNumber": "六-14",
          "originalType": "single",
          "originalQuestion": "由 CPU 產生的位址稱為？",
          "referenceAnswer": "logical address。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "CPU 產生邏輯/虛擬位址，MMU 轉換為實體位址。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "logical address"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "113碩_圖書資訊學研究所_計算機概論.pdf",
            "localPath": "sources/pdfs/113_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "1ef0fb7950b6d53cdbd12978229e0661d49ac4f781d6887b640af8862f0597bc"
          }
        }
      ]
    },
    {
      "year": 112,
      "title": "112學年度 計算機概論",
      "sourcePath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "112-1-1",
          "number": "一-1",
          "type": "short",
          "prompt": "名詞解釋：Deadlock。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "一組程序各自持有資源並等待組內其他程序所持資源，形成循環等待，使所有程序永久無法前進。必要條件為互斥、占有且等待、不可搶占、循環等待；可用預防、避免（如 Banker）、偵測後復原處理。",
          "explanation": "需寫意涵、成因/條件與至少一種處理原理。",
          "keyPoints": [
            "四必要條件",
            "預防避免偵測"
          ],
          "topic": "作業系統",
          "points": 8,
          "examYear": 112,
          "originalNumber": "一-1",
          "originalType": "short",
          "originalQuestion": "名詞解釋：Deadlock。",
          "referenceAnswer": "一組程序各自持有資源並等待組內其他程序所持資源，形成循環等待，使所有程序永久無法前進。必要條件為互斥、占有且等待、不可搶占、循環等待；可用預防、避免（如 Banker）、偵測後復原處理。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "需寫意涵、成因/條件與至少一種處理原理。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "四必要條件",
            "預防避免偵測"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "50c4632720b887bf96de4e13b2ddb1ce1acb1506dc2fc475a8ea1849ac5a0d2e"
          }
        },
        {
          "id": "112-1-2",
          "number": "一-2",
          "type": "short",
          "prompt": "名詞解釋：Thread。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Thread 是程序內 CPU 排程與執行的基本單位，有自己的程式計數器、暫存器與 stack，同程序執行緒共享程式碼、資料與開啟檔案。優點是切換成本低、回應快與便於平行；缺點是共享資料需同步，否則有 race condition。",
          "explanation": "要區分 process 的資源容器與 thread 的執行單位。",
          "keyPoints": [
            "共享位址空間",
            "獨立 stack",
            "同步"
          ],
          "topic": "作業系統",
          "points": 8,
          "examYear": 112,
          "originalNumber": "一-2",
          "originalType": "short",
          "originalQuestion": "名詞解釋：Thread。",
          "referenceAnswer": "Thread 是程序內 CPU 排程與執行的基本單位，有自己的程式計數器、暫存器與 stack，同程序執行緒共享程式碼、資料與開啟檔案。優點是切換成本低、回應快與便於平行；缺點是共享資料需同步，否則有 race condition。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "要區分 process 的資源容器與 thread 的執行單位。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "共享位址空間",
            "獨立 stack",
            "同步"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c2c5e5ab5df639d4be4ad7dabbc90347a2fe6c10e48d0346ec3a6c40c8401201"
          }
        },
        {
          "id": "112-1-3",
          "number": "一-3",
          "type": "short",
          "prompt": "名詞解釋：Hashing。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "用雜湊函數 h(key) 將鍵映射到固定範圍的 bucket/index，以平均 O(1) 完成查找、插入、刪除。不同鍵映射同位置稱 collision，可用 chaining 或 open addressing 處理；效能受函數品質、負載因子與 rehash 影響。",
          "explanation": "密碼雜湊還要求單向性與抗碰撞，但一般資料結構雜湊重點是快速定位。",
          "keyPoints": [
            "hash function",
            "collision",
            "平均O(1)"
          ],
          "topic": "資料結構",
          "points": 8,
          "examYear": 112,
          "originalNumber": "一-3",
          "originalType": "short",
          "originalQuestion": "名詞解釋：Hashing。",
          "referenceAnswer": "用雜湊函數 h(key) 將鍵映射到固定範圍的 bucket/index，以平均 O(1) 完成查找、插入、刪除。不同鍵映射同位置稱 collision，可用 chaining 或 open addressing 處理；效能受函數品質、負載因子與 rehash 影響。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "密碼雜湊還要求單向性與抗碰撞，但一般資料結構雜湊重點是快速定位。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "hash function",
            "collision",
            "平均O(1)"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6519ede25605b5cb74693c7a22397a987d0e26f9a716b5c1de9776adbcd1e7b3"
          }
        },
        {
          "id": "112-1-4",
          "number": "一-4",
          "type": "short",
          "prompt": "名詞解釋：Parity Check。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "在資料位元之外加入 parity bit，使整體 1 的個數為偶數（even parity）或奇數（odd parity）。接收端重算 parity，若不符則偵測傳輸錯誤。它能偵測奇數個位元翻轉，但無法定位/更正，也可能漏掉偶數個位元錯誤。",
          "explanation": "寫出產生、檢查方式與能力限制。",
          "keyPoints": [
            "even/odd parity",
            "偵錯不可更正"
          ],
          "topic": "資料通訊",
          "points": 8,
          "examYear": 112,
          "originalNumber": "一-4",
          "originalType": "short",
          "originalQuestion": "名詞解釋：Parity Check。",
          "referenceAnswer": "在資料位元之外加入 parity bit，使整體 1 的個數為偶數（even parity）或奇數（odd parity）。接收端重算 parity，若不符則偵測傳輸錯誤。它能偵測奇數個位元翻轉，但無法定位/更正，也可能漏掉偶數個位元錯誤。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "寫出產生、檢查方式與能力限制。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "even/odd parity",
            "偵錯不可更正"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "4e630c7fc8e94e6352f7dd3cde9904ae0487fc61d0c79e37da4f962dee9a6577"
          }
        },
        {
          "id": "112-1-5",
          "number": "一-5",
          "type": "short",
          "prompt": "名詞解釋：NP-Complete。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "同時屬於 NP 且為 NP-hard 的決定問題：候選解可在多項式時間驗證，且所有 NP 問題都可在多項式時間歸約到它。若任一 NP-complete 問題有多項式時間演算法，則 P=NP。證明通常先證明在 NP，再由已知 NP-complete 問題做多項式歸約。",
          "explanation": "NP 不等於「非多項式」，而是 nondeterministic polynomial time。",
          "keyPoints": [
            "NP",
            "NP-hard",
            "多項式歸約"
          ],
          "topic": "演算法",
          "points": 8,
          "examYear": 112,
          "originalNumber": "一-5",
          "originalType": "short",
          "originalQuestion": "名詞解釋：NP-Complete。",
          "referenceAnswer": "同時屬於 NP 且為 NP-hard 的決定問題：候選解可在多項式時間驗證，且所有 NP 問題都可在多項式時間歸約到它。若任一 NP-complete 問題有多項式時間演算法，則 P=NP。證明通常先證明在 NP，再由已知 NP-complete 問題做多項式歸約。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "NP 不等於「非多項式」，而是 nondeterministic polynomial time。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "NP",
            "NP-hard",
            "多項式歸約"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d623f9dd25ddc6993f4658f50cdb0c9fb7c74f5474919f5a39d8d66029224259"
          }
        },
        {
          "id": "112-2-1",
          "number": "二-1",
          "type": "short",
          "prompt": "資料庫正規化的目的為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "依功能相依把大表分解為結構良好的關係，降低資料重複，避免新增、刪除、更新異常，維持一致性與完整性；理想分解還要無損連接，並盡量保存相依性。",
          "explanation": "正規化不是單純把表拆小，而是依相依關係消除異常。",
          "keyPoints": [
            "降低冗餘",
            "避免三種異常",
            "無損分解"
          ],
          "topic": "資料庫",
          "points": 4,
          "examYear": 112,
          "originalNumber": "二-1",
          "originalType": "short",
          "originalQuestion": "資料庫正規化的目的為何？",
          "referenceAnswer": "依功能相依把大表分解為結構良好的關係，降低資料重複，避免新增、刪除、更新異常，維持一致性與完整性；理想分解還要無損連接，並盡量保存相依性。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "正規化不是單純把表拆小，而是依相依關係消除異常。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "降低冗餘",
            "避免三種異常",
            "無損分解"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "9b66446a7d398e979c01872735b4902cc9a9d291a790871bdc2dbdbec52862b0"
          }
        },
        {
          "id": "112-2-2",
          "number": "二-2",
          "type": "short",
          "prompt": "何謂第二正規化（2NF）？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "關係先滿足 1NF，且每個非主屬性都完全功能相依於每一候選鍵，不得只依賴複合候選鍵的一部分。單一欄位候選鍵的 1NF 關係自動滿足 2NF。",
          "explanation": "核心是消除 partial dependency。",
          "keyPoints": [
            "1NF",
            "無部分相依"
          ],
          "topic": "資料庫",
          "points": 4,
          "examYear": 112,
          "originalNumber": "二-2",
          "originalType": "short",
          "originalQuestion": "何謂第二正規化（2NF）？",
          "referenceAnswer": "關係先滿足 1NF，且每個非主屬性都完全功能相依於每一候選鍵，不得只依賴複合候選鍵的一部分。單一欄位候選鍵的 1NF 關係自動滿足 2NF。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "核心是消除 partial dependency。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "1NF",
            "無部分相依"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a35c5d3683d5faa471345561731437af53cd313de8765295010460a13ae4f565"
          }
        },
        {
          "id": "112-2-3",
          "number": "二-3",
          "type": "calculation",
          "prompt": "依「專案編號、專案名稱、員工編號、員工姓名、職稱、工作時薪、工作時數」相依圖分解至 3NF。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "相依可寫為：專案編號→專案名稱；員工編號→員工姓名,職稱；職稱→工作時薪；(專案編號,員工編號)→工作時數。3NF：PROJECT(專案編號 PK,專案名稱)；EMPLOYEE(員工編號 PK,員工姓名,職稱 FK)；JOB(職稱 PK,工作時薪)；ASSIGNMENT(專案編號 FK,員工編號 FK,工作時數, PK(專案編號,員工編號))。",
          "explanation": "先移除複合鍵的部分相依，再移除職稱→時薪的傳遞相依。",
          "keyPoints": [
            "部分相依",
            "傳遞相依",
            "四表"
          ],
          "topic": "資料庫",
          "points": 8,
          "examYear": 112,
          "originalNumber": "二-3",
          "originalType": "calculation",
          "originalQuestion": "依「專案編號、專案名稱、員工編號、員工姓名、職稱、工作時薪、工作時數」相依圖分解至 3NF。",
          "referenceAnswer": "相依可寫為：專案編號→專案名稱；員工編號→員工姓名,職稱；職稱→工作時薪；(專案編號,員工編號)→工作時數。3NF：PROJECT(專案編號 PK,專案名稱)；EMPLOYEE(員工編號 PK,員工姓名,職稱 FK)；JOB(職稱 PK,工作時薪)；ASSIGNMENT(專案編號 FK,員工編號 FK,工作時數, PK(專案編號,員工編號))。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "先移除複合鍵的部分相依，再移除職稱→時薪的傳遞相依。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "部分相依",
            "傳遞相依",
            "四表"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "3b94551f7f9108adaa189c67d28e333ce9ce51c52ae015788c453719f63b032f"
          }
        },
        {
          "id": "112-3-1",
          "number": "三-1",
          "type": "short",
          "prompt": "Page replacement 應用於作業系統哪一部分？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "虛擬記憶體的 demand paging。發生 page fault 且沒有空 frame 時，由替換演算法選 victim page 換出，以便載入所需頁面。",
          "explanation": "屬於記憶體管理，不是 CPU 排程。",
          "keyPoints": [
            "virtual memory",
            "page fault"
          ],
          "topic": "作業系統",
          "points": 2,
          "examYear": 112,
          "originalNumber": "三-1",
          "originalType": "short",
          "originalQuestion": "Page replacement 應用於作業系統哪一部分？",
          "referenceAnswer": "虛擬記憶體的 demand paging。發生 page fault 且沒有空 frame 時，由替換演算法選 victim page 換出，以便載入所需頁面。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "屬於記憶體管理，不是 CPU 排程。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "virtual memory",
            "page fault"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6f64b2a6479bf6f5d34229307918d3b0ef013913e62748beadb0dba486c709bc"
          }
        },
        {
          "id": "112-3-2",
          "number": "三-2",
          "type": "single",
          "prompt": "多元程式規劃程度愈高而 CPU 使用率不增反降，通常是何現象？",
          "options": [
            {
              "key": "A",
              "text": "demand paging"
            },
            {
              "key": "B",
              "text": "Belady anomaly"
            },
            {
              "key": "C",
              "text": "thrashing"
            },
            {
              "key": "D",
              "text": "page fault"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "Thrashing（顛簸/抖動）。",
          "explanation": "程序工作集合超過可用 frame，系統大多時間忙於換頁，CPU 等待 I/O。",
          "keyPoints": [
            "thrashing"
          ],
          "topic": "作業系統",
          "points": 2,
          "examYear": 112,
          "originalNumber": "三-2",
          "originalType": "single",
          "originalQuestion": "多元程式規劃程度愈高而 CPU 使用率不增反降，通常是何現象？",
          "referenceAnswer": "Thrashing（顛簸/抖動）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "程序工作集合超過可用 frame，系統大多時間忙於換頁，CPU 等待 I/O。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "thrashing"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "71ae180ac553a479d85d8f3b538ebdaec83a77b65082cffa79d7de810785a258"
          }
        },
        {
          "id": "112-3-3",
          "number": "三-3",
          "type": "calculation",
          "prompt": "參考串 1,2,3,1,5,1,0,5,2,1,5,1,4,2，三個 frame，分別求 LRU 與 FIFO page faults。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "LRU=9 次；fault 發生在 1,2,3,5,0,2,1,4,2。FIFO=11 次；fault 發生在 1,2,3,5,1,0,2,5,1,4,2。逐次維護最近使用順序或 FIFO queue，命中不增加 fault；FIFO 命中也不重排 queue。",
          "explanation": "常見失分是把 FIFO 命中頁移到隊尾，或 LRU 只看載入時間。",
          "keyPoints": [
            "LRU 9",
            "FIFO 11"
          ],
          "topic": "作業系統",
          "points": 10,
          "examYear": 112,
          "originalNumber": "三-3",
          "originalType": "calculation",
          "originalQuestion": "參考串 1,2,3,1,5,1,0,5,2,1,5,1,4,2，三個 frame，分別求 LRU 與 FIFO page faults。",
          "referenceAnswer": "LRU=9 次；fault 發生在 1,2,3,5,0,2,1,4,2。FIFO=11 次；fault 發生在 1,2,3,5,1,0,2,5,1,4,2。逐次維護最近使用順序或 FIFO queue，命中不增加 fault；FIFO 命中也不重排 queue。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "常見失分是把 FIFO 命中頁移到隊尾，或 LRU 只看載入時間。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "LRU 9",
            "FIFO 11"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a00601323adb7939144c524e8a68cc0dc565732928eebf7f9aae46148abed122"
          }
        },
        {
          "id": "112-4-1",
          "number": "四-1",
          "type": "calculation",
          "prompt": "15 筆交易、min support=0.2；列出所有頻繁 3-itemset 並算 support。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "門檻計數為 15×0.2=3。唯一頻繁 3-itemset 是 {S1,S2,S5}，出現在 TID008、010、012、013、015，共 5 次，support=5/15=1/3≈0.333。其他 3-itemset 次數都小於 3。",
          "explanation": "先用 Apriori 性質剪枝，再掃描候選 3-itemset。",
          "keyPoints": [
            "{S1,S2,S5}",
            "support 0.333"
          ],
          "topic": "資料探勘",
          "points": 5,
          "examYear": 112,
          "originalNumber": "四-1",
          "originalType": "calculation",
          "originalQuestion": "15 筆交易、min support=0.2；列出所有頻繁 3-itemset 並算 support。",
          "referenceAnswer": "門檻計數為 15×0.2=3。唯一頻繁 3-itemset 是 {S1,S2,S5}，出現在 TID008、010、012、013、015，共 5 次，support=5/15=1/3≈0.333。其他 3-itemset 次數都小於 3。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "先用 Apriori 性質剪枝，再掃描候選 3-itemset。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "{S1,S2,S5}",
            "support 0.333"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b7583dd5f61dc11a86110977dd7f7abeaaa40ea1177a1f05c990470872e7f274"
          }
        },
        {
          "id": "112-4-2",
          "number": "四-2",
          "type": "calculation",
          "prompt": "由頻繁 3-itemset 列出 support≥0.2 且 confidence≥0.6 的關聯規則。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "{S1,S2,S5} 的 support=5/15。通過規則：{S1,S5}→S2，confidence=5/5=1；{S2,S5}→S1，5/6≈0.833；S5→{S1,S2}，5/6≈0.833。{S1,S2}→S5 為 5/9≈0.556，不達 0.6；S1→{S2,S5}=0.5、S2→{S1,S5}=5/14 也不達標。",
          "explanation": "confidence(X→Y)=support(X∪Y)/support(X)。",
          "keyPoints": [
            "3 rules",
            "confidence"
          ],
          "topic": "資料探勘",
          "points": 5,
          "examYear": 112,
          "originalNumber": "四-2",
          "originalType": "calculation",
          "originalQuestion": "由頻繁 3-itemset 列出 support≥0.2 且 confidence≥0.6 的關聯規則。",
          "referenceAnswer": "{S1,S2,S5} 的 support=5/15。通過規則：{S1,S5}→S2，confidence=5/5=1；{S2,S5}→S1，5/6≈0.833；S5→{S1,S2}，5/6≈0.833。{S1,S2}→S5 為 5/9≈0.556，不達 0.6；S1→{S2,S5}=0.5、S2→{S1,S5}=5/14 也不達標。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "confidence(X→Y)=support(X∪Y)/support(X)。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "3 rules",
            "confidence"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "318cdb2c9b77dbd73d344e7e1ec04edf85555f4d7ac61286327b05d29b7d52d8"
          }
        },
        {
          "id": "112-4-3",
          "number": "四-3",
          "type": "short",
          "prompt": "關聯規則屬於監督式或非監督式學習？為什麼？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "通常歸為非監督式學習。輸入交易沒有預先提供的類別標籤或目標值，演算法從共現頻率中自行發現 frequent itemsets 與 if-then 關聯；support/confidence 衡量關聯強度，不是用標籤計算預測誤差。",
          "explanation": "規則有 consequent 不代表資料具有監督標籤。",
          "keyPoints": [
            "無標籤",
            "共現模式"
          ],
          "topic": "資料探勘",
          "points": 5,
          "examYear": 112,
          "originalNumber": "四-3",
          "originalType": "short",
          "originalQuestion": "關聯規則屬於監督式或非監督式學習？為什麼？",
          "referenceAnswer": "通常歸為非監督式學習。輸入交易沒有預先提供的類別標籤或目標值，演算法從共現頻率中自行發現 frequent itemsets 與 if-then 關聯；support/confidence 衡量關聯強度，不是用標籤計算預測誤差。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "規則有 consequent 不代表資料具有監督標籤。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "無標籤",
            "共現模式"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "56236d89de8ba11d98fc7db13f911a08fb9ece9ecdb75a4e47afefe1e7a993b7"
          }
        },
        {
          "id": "112-5",
          "number": "五",
          "type": "essay",
          "prompt": "簡述 ChatGPT 技術，並舉例說明可應用於圖書館或博物館的服務（至少 250 字）。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "ChatGPT 以 Transformer 大型語言模型為核心，先在大量文字上用 next-token prediction 預訓練，再經指令微調與人類偏好/安全對齊，使其能依對話脈絡生成回答。館所應用可包含：自然語言館藏查詢、跨語言問答、文獻摘要與主題比較、個人化書單、展品導覽、閱讀難度改寫、無障礙替代文字、館員 FAQ 草稿及 metadata 輔助。較可靠的做法是用 RAG 先檢索館藏目錄、數位典藏與權威研究，再讓模型依證據回答並附引用；對查無資料的問題應拒答或標示不確定。另需由館員審核，處理個資、著作權、偏誤、幻覺與兒少安全，並以任務完成率、引用正確率、學習成效及使用者滿意度評估。",
          "explanation": "技術原理、具體服務、可靠性與倫理治理四段俱全。",
          "keyPoints": [
            "Transformer",
            "指令對齊",
            "RAG",
            "館員審核",
            "倫理"
          ],
          "topic": "生成式AI與圖書館",
          "points": 15,
          "examYear": 112,
          "originalNumber": "五",
          "originalType": "essay",
          "originalQuestion": "簡述 ChatGPT 技術，並舉例說明可應用於圖書館或博物館的服務（至少 250 字）。",
          "referenceAnswer": "ChatGPT 以 Transformer 大型語言模型為核心，先在大量文字上用 next-token prediction 預訓練，再經指令微調與人類偏好/安全對齊，使其能依對話脈絡生成回答。館所應用可包含：自然語言館藏查詢、跨語言問答、文獻摘要與主題比較、個人化書單、展品導覽、閱讀難度改寫、無障礙替代文字、館員 FAQ 草稿及 metadata 輔助。較可靠的做法是用 RAG 先檢索館藏目錄、數位典藏與權威研究，再讓模型依證據回答並附引用；對查無資料的問題應拒答或標示不確定。另需由館員審核，處理個資、著作權、偏誤、幻覺與兒少安全，並以任務完成率、引用正確率、學習成效及使用者滿意度評估。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "技術原理、具體服務、可靠性與倫理治理四段俱全。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Transformer",
            "指令對齊",
            "RAG",
            "館員審核",
            "倫理"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "112碩_圖資所_計算機概論.pdf",
            "localPath": "sources/pdfs/112_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "49fd29824f4e31148a68b84d411dfd5ee2ff6e393c9ba18e8a7d2860862a1459"
          }
        }
      ]
    },
    {
      "year": 107,
      "title": "107 學年度圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "107-1",
          "number": "1",
          "type": "essay",
          "prompt": "請解釋下列詞彙之意義、區別、應用或以範例說明：1.1 Normalization（關聯式資料庫理論）；1.2 A/B Testing（使用者經驗最佳化／網頁設計）；1.3 Amazon Alexa and Google Home（3C 家電）；1.4 Hash and collision（資料結構與演算法）；1.5 Stateful vs stateless connection（電腦網路）。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "1.1 正規化是依函數相依把大表分解成結構良好且可無損連接的關聯，常依序達到 1NF、2NF、3NF/BCNF，以降低重複資料及新增、刪除、更新異常；代價是查詢時可能增加 JOIN。\n1.2 A/B Testing 將使用者隨機分流到基準版 A 與變體 B，事先定義轉換率、停留時間等指標，累積足夠樣本後用統計檢定比較。重點是隨機化、一次控制主要變因、避免過早停止與多重比較偏誤。\n1.3 Alexa 與 Google Home 都是以語音助理為核心的智慧音箱／家庭控制平台，流程包含喚醒詞、語音辨識、自然語言理解、雲端服務與語音合成，可查詢資訊、播放媒體及控制 IoT；差別主要在服務生態、第三方技能與帳號整合。\n1.4 Hash function 把 key 映射到雜湊表索引，理想上分布均勻，平均搜尋、插入、刪除可達 O(1)。不同 key 映到同一索引稱 collision，可用 chaining（每格串列）或 open addressing（線性／平方探測、雙重雜湊）處理；負載因子過高時要 rehash。\n1.5 Stateful 連線由伺服器保留會話狀態，後續請求依賴先前互動，例如 TCP 連線與登入 session；stateless 每個請求自帶完成處理所需資訊，伺服器不依賴先前請求，例如 HTTP 語意。前者易維持連續流程，後者較易水平擴充與容錯，但應注意 HTTP 可藉 cookie/session 建立應用層狀態。",
          "explanation": "名詞題不要只翻譯；每小題至少寫定義、運作方式、優缺點或一個實例。",
          "keyPoints": [
            "正規化與異常",
            "A/B 隨機分流與統計",
            "語音助理流程",
            "碰撞處理",
            "stateful 與 stateless 取捨"
          ],
          "topic": "綜合名詞",
          "points": 25,
          "examYear": 107,
          "originalNumber": "1",
          "originalType": "essay",
          "originalQuestion": "請解釋下列詞彙之意義、區別、應用或以範例說明：1.1 Normalization（關聯式資料庫理論）；1.2 A/B Testing（使用者經驗最佳化／網頁設計）；1.3 Amazon Alexa and Google Home（3C 家電）；1.4 Hash and collision（資料結構與演算法）；1.5 Stateful vs stateless connection（電腦網路）。",
          "referenceAnswer": "1.1 正規化是依函數相依把大表分解成結構良好且可無損連接的關聯，常依序達到 1NF、2NF、3NF/BCNF，以降低重複資料及新增、刪除、更新異常；代價是查詢時可能增加 JOIN。\n1.2 A/B Testing 將使用者隨機分流到基準版 A 與變體 B，事先定義轉換率、停留時間等指標，累積足夠樣本後用統計檢定比較。重點是隨機化、一次控制主要變因、避免過早停止與多重比較偏誤。\n1.3 Alexa 與 Google Home 都是以語音助理為核心的智慧音箱／家庭控制平台，流程包含喚醒詞、語音辨識、自然語言理解、雲端服務與語音合成，可查詢資訊、播放媒體及控制 IoT；差別主要在服務生態、第三方技能與帳號整合。\n1.4 Hash function 把 key 映射到雜湊表索引，理想上分布均勻，平均搜尋、插入、刪除可達 O(1)。不同 key 映到同一索引稱 collision，可用 chaining（每格串列）或 open addressing（線性／平方探測、雙重雜湊）處理；負載因子過高時要 rehash。\n1.5 Stateful 連線由伺服器保留會話狀態，後續請求依賴先前互動，例如 TCP 連線與登入 session；stateless 每個請求自帶完成處理所需資訊，伺服器不依賴先前請求，例如 HTTP 語意。前者易維持連續流程，後者較易水平擴充與容錯，但應注意 HTTP 可藉 cookie/session 建立應用層狀態。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "名詞題不要只翻譯；每小題至少寫定義、運作方式、優缺點或一個實例。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "正規化與異常",
            "A/B 隨機分流與統計",
            "語音助理流程",
            "碰撞處理",
            "stateful 與 stateless 取捨"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "long_prompt:+1",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "badf7bfd245b9ddaafea392445ab7ee7ed6d2defdbe1eeb4ba627c1f5f32ae80"
          }
        },
        {
          "id": "107-2.1",
          "number": "2.1",
          "type": "single",
          "prompt": "下列何者比較不是關聯式資料庫系統？",
          "options": [
            {
              "key": "A",
              "text": "SQLite"
            },
            {
              "key": "B",
              "text": "MySQL"
            },
            {
              "key": "C",
              "text": "NoSQL"
            },
            {
              "key": "D",
              "text": "MariaDB"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "C。NoSQL 是非關聯式資料庫的總稱；SQLite、MySQL、MariaDB 均為關聯式資料庫管理系統。",
          "explanation": "NoSQL 不是單一產品，常見模型有 key-value、document、column-family 與 graph。",
          "keyPoints": [
            "RDBMS",
            "NoSQL"
          ],
          "topic": "資料庫",
          "points": 5,
          "examYear": 107,
          "originalNumber": "2.1",
          "originalType": "single",
          "originalQuestion": "下列何者比較不是關聯式資料庫系統？",
          "referenceAnswer": "C。NoSQL 是非關聯式資料庫的總稱；SQLite、MySQL、MariaDB 均為關聯式資料庫管理系統。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "NoSQL 不是單一產品，常見模型有 key-value、document、column-family 與 graph。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "RDBMS",
            "NoSQL"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "150f64b7f554fd32f2a87c01b9393a49fc864d1e17b5aac6b7e26902eab1d618"
          }
        },
        {
          "id": "107-2.2",
          "number": "2.2",
          "type": "single",
          "prompt": "下列哪一種不是在伺服器端執行的程式環境或程式架構？",
          "options": [
            {
              "key": "A",
              "text": "Flask"
            },
            {
              "key": "B",
              "text": "Angular"
            },
            {
              "key": "C",
              "text": "Node.js"
            },
            {
              "key": "D",
              "text": "Nginx"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B。Angular 主要是在瀏覽器端執行的前端框架；Flask、Node.js 可在伺服器端執行，Nginx 是伺服器端 Web／反向代理伺服器。",
          "explanation": "辨識重點是程式主要執行位置，而非是否參與 Web 系統。",
          "keyPoints": [
            "前端框架",
            "伺服器端"
          ],
          "topic": "Web",
          "points": 5,
          "examYear": 107,
          "originalNumber": "2.2",
          "originalType": "single",
          "originalQuestion": "下列哪一種不是在伺服器端執行的程式環境或程式架構？",
          "referenceAnswer": "B。Angular 主要是在瀏覽器端執行的前端框架；Flask、Node.js 可在伺服器端執行，Nginx 是伺服器端 Web／反向代理伺服器。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "辨識重點是程式主要執行位置，而非是否參與 Web 系統。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "前端框架",
            "伺服器端"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "608147129d19b8e344773e04da62f1352f696c0af2996b40044ecdec7aed1f66"
          }
        },
        {
          "id": "107-2.3",
          "number": "2.3",
          "type": "single",
          "prompt": "下列哪一種不是內容管理系統（Content Management System）？",
          "options": [
            {
              "key": "A",
              "text": "Koha"
            },
            {
              "key": "B",
              "text": "EPrints"
            },
            {
              "key": "C",
              "text": "Drupal"
            },
            {
              "key": "D",
              "text": "Joomla!"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "A。Koha 是整合式圖書館系統（ILS）；EPrints 是機構典藏內容管理軟體，Drupal 與 Joomla! 是一般 CMS。",
          "explanation": "Koha 的核心工作是編目、流通、採訪與 OPAC，不是一般內容發布。",
          "keyPoints": [
            "Koha",
            "ILS",
            "CMS"
          ],
          "topic": "資訊系統",
          "points": 5,
          "examYear": 107,
          "originalNumber": "2.3",
          "originalType": "single",
          "originalQuestion": "下列哪一種不是內容管理系統（Content Management System）？",
          "referenceAnswer": "A。Koha 是整合式圖書館系統（ILS）；EPrints 是機構典藏內容管理軟體，Drupal 與 Joomla! 是一般 CMS。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Koha 的核心工作是編目、流通、採訪與 OPAC，不是一般內容發布。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Koha",
            "ILS",
            "CMS"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "9e5c8dbde16c46e0641085dede955d7a7230af338967cb14702ce42983ca265a"
          }
        },
        {
          "id": "107-2.4",
          "number": "2.4",
          "type": "single",
          "prompt": "下列哪一種不是網路通訊協定（network protocol）？",
          "options": [
            {
              "key": "A",
              "text": "Unix shell"
            },
            {
              "key": "B",
              "text": "telnet"
            },
            {
              "key": "C",
              "text": "FTP"
            },
            {
              "key": "D",
              "text": "HTTP"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "A。Unix shell 是命令直譯器；Telnet、FTP、HTTP 都是應用層網路協定。",
          "explanation": "不要把可用於網路環境的工具與協定混為一談。",
          "keyPoints": [
            "網路協定",
            "shell"
          ],
          "topic": "網路",
          "points": 5,
          "examYear": 107,
          "originalNumber": "2.4",
          "originalType": "single",
          "originalQuestion": "下列哪一種不是網路通訊協定（network protocol）？",
          "referenceAnswer": "A。Unix shell 是命令直譯器；Telnet、FTP、HTTP 都是應用層網路協定。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "不要把可用於網路環境的工具與協定混為一談。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "網路協定",
            "shell"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "fd92bbfa2f68283a805047ae0161dfbce0bb3cf140051f06a74ced34e88f0276"
          }
        },
        {
          "id": "107-2.5",
          "number": "2.5",
          "type": "single",
          "prompt": "計算後序表達式「3 1 - 2 *」的值。",
          "options": [
            {
              "key": "A",
              "text": "7"
            },
            {
              "key": "B",
              "text": "6"
            },
            {
              "key": "C",
              "text": "5"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D。先算 3 1 - 得 2，再以 2 2 * 得 4。",
          "explanation": "由左至右掃描；遇運算子時，先彈出右運算元，再彈出左運算元。",
          "keyPoints": [
            "postfix",
            "stack"
          ],
          "topic": "資料結構",
          "points": 5,
          "examYear": 107,
          "originalNumber": "2.5",
          "originalType": "single",
          "originalQuestion": "計算後序表達式「3 1 - 2 *」的值。",
          "referenceAnswer": "D。先算 3 1 - 得 2，再以 2 2 * 得 4。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "由左至右掃描；遇運算子時，先彈出右運算元，再彈出左運算元。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "postfix",
            "stack"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "763b1868d750a510cbc6cb5060812e5b1d4421fb0c34aa6c7ffc25eacc4e8872"
          }
        },
        {
          "id": "107-3",
          "number": "3",
          "type": "calculation",
          "prompt": "給定遞迴 Fibonacci 程式：fib(n) 在 n<=2 時回傳 1，否則回傳 fib(n-1)+fib(n-2)。當呼叫 fib(6) 時，含「+ fib(n-2)」的第 6 行會被執行幾次？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "7 次。第 6 行只在 n>2 的呼叫中執行一次。令 T(1)=T(2)=0，T(n)=1+T(n-1)+T(n-2)，因此 T(3)=1、T(4)=2、T(5)=4、T(6)=7。",
          "explanation": "常見錯誤是把函式總呼叫數當成該行執行數；base case 不會執行第 6 行。",
          "keyPoints": [
            "遞迴樹",
            "T(n)=1+T(n-1)+T(n-2)",
            "7 次"
          ],
          "topic": "遞迴",
          "points": 25,
          "examYear": 107,
          "originalNumber": "3",
          "originalType": "calculation",
          "originalQuestion": "給定遞迴 Fibonacci 程式：fib(n) 在 n<=2 時回傳 1，否則回傳 fib(n-1)+fib(n-2)。當呼叫 fib(6) 時，含「+ fib(n-2)」的第 6 行會被執行幾次？",
          "referenceAnswer": "7 次。第 6 行只在 n>2 的呼叫中執行一次。令 T(1)=T(2)=0，T(n)=1+T(n-1)+T(n-2)，因此 T(3)=1、T(4)=2、T(5)=4、T(6)=7。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "常見錯誤是把函式總呼叫數當成該行執行數；base case 不會執行第 6 行。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "遞迴樹",
            "T(n)=1+T(n-1)+T(n-2)",
            "7 次"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "ec339783444dc4becb3cb5cb549d756bf43652656a61670954c7b7d1e33147fc"
          }
        },
        {
          "id": "107-4",
          "number": "4",
          "type": "essay",
          "prompt": "撰寫程式或虛擬碼計算後序表達式，例如「3 5 - 3 *」。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "使用 stack：\nfunction evalPostfix(tokens):\n  s = empty stack\n  for token in tokens:\n    if token is a number: push(s, number(token))\n    else:\n      right = pop(s)\n      left = pop(s)\n      push(s, apply(token, left, right))\n  if size(s) != 1: error\n  return pop(s)\n\n例如 3 5 - 3 *：push 3、push 5、做 3-5=-2、push 3、做 -2*3=-6。實作時要檢查運算元不足、除以零與最後堆疊是否只剩一值。",
          "explanation": "減法與除法的左右順序最常失分：第一次 pop 是右運算元。",
          "keyPoints": [
            "stack",
            "由左至右掃描",
            "右運算元先 pop",
            "錯誤檢查"
          ],
          "topic": "資料結構與程式",
          "points": 25,
          "examYear": 107,
          "originalNumber": "4",
          "originalType": "essay",
          "originalQuestion": "撰寫程式或虛擬碼計算後序表達式，例如「3 5 - 3 *」。",
          "referenceAnswer": "使用 stack：\nfunction evalPostfix(tokens):\n  s = empty stack\n  for token in tokens:\n    if token is a number: push(s, number(token))\n    else:\n      right = pop(s)\n      left = pop(s)\n      push(s, apply(token, left, right))\n  if size(s) != 1: error\n  return pop(s)\n\n例如 3 5 - 3 *：push 3、push 5、做 3-5=-2、push 3、做 -2*3=-6。實作時要檢查運算元不足、除以零與最後堆疊是否只剩一值。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "減法與除法的左右順序最常失分：第一次 pop 是右運算元。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "stack",
            "由左至右掃描",
            "右運算元先 pop",
            "錯誤檢查"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "107碩_圖資所_電子計算機概論.pdf",
            "localPath": "sources/pdfs/107_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "8286b54cf21093eea1c2c7fd41fb84659d57101850ce73d10b42003abec920a3"
          }
        }
      ]
    },
    {
      "year": 106,
      "title": "106 學年度圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "106-1",
          "number": "一",
          "type": "essay",
          "prompt": "解釋名詞並說明意義、區別或範例：Referential Integrity；Agile Software Development；Breadth-First Search vs Depth-First Search；Program vs Process。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Referential Integrity：外鍵值必須為 NULL（若允許）或對應到被參照表中存在的主鍵／候選鍵，防止孤兒資料；刪改主表時可採 RESTRICT、CASCADE、SET NULL 等規則。\nAgile Software Development：以短週期迭代、可工作的軟體、持續回饋與擁抱變更為核心；常見 Scrum／Kanban，配合 backlog、sprint、CI 與回顧。它不是不做文件，而是文件與流程服務於交付價值。\nBFS vs DFS：BFS 用 queue 逐層擴展，在無權圖可找最少邊路徑，空間常較大；DFS 用 stack／遞迴沿一路徑深入再回溯，適合拓樸排序、連通性與解迷宮，通常不保證最短路。\nProgram vs Process：program 是磁碟上的被動指令與資料；process 是程式載入執行後的動態實體，具有 PID、程式計數器、暫存器、位址空間與資源。同一程式可同時產生多個 process。",
          "explanation": "比較題要明寫資料結構、走訪順序、典型用途及是否保證最短路。",
          "keyPoints": [
            "外鍵完整性",
            "敏捷迭代",
            "BFS queue",
            "DFS stack",
            "程式與行程"
          ],
          "topic": "綜合名詞",
          "points": 20,
          "examYear": 106,
          "originalNumber": "一",
          "originalType": "essay",
          "originalQuestion": "解釋名詞並說明意義、區別或範例：Referential Integrity；Agile Software Development；Breadth-First Search vs Depth-First Search；Program vs Process。",
          "referenceAnswer": "Referential Integrity：外鍵值必須為 NULL（若允許）或對應到被參照表中存在的主鍵／候選鍵，防止孤兒資料；刪改主表時可採 RESTRICT、CASCADE、SET NULL 等規則。\nAgile Software Development：以短週期迭代、可工作的軟體、持續回饋與擁抱變更為核心；常見 Scrum／Kanban，配合 backlog、sprint、CI 與回顧。它不是不做文件，而是文件與流程服務於交付價值。\nBFS vs DFS：BFS 用 queue 逐層擴展，在無權圖可找最少邊路徑，空間常較大；DFS 用 stack／遞迴沿一路徑深入再回溯，適合拓樸排序、連通性與解迷宮，通常不保證最短路。\nProgram vs Process：program 是磁碟上的被動指令與資料；process 是程式載入執行後的動態實體，具有 PID、程式計數器、暫存器、位址空間與資源。同一程式可同時產生多個 process。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "比較題要明寫資料結構、走訪順序、典型用途及是否保證最短路。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "外鍵完整性",
            "敏捷迭代",
            "BFS queue",
            "DFS stack",
            "程式與行程"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "ad1b449f4fc737cbfda996ca81b49a4942be812940a0639387f8662232ea9b3c"
          }
        },
        {
          "id": "106-2.1",
          "number": "二(一)",
          "type": "single",
          "prompt": "下列何者不是資料庫系統的主要特性？",
          "options": [
            {
              "key": "A",
              "text": "資料完整性"
            },
            {
              "key": "B",
              "text": "資料獨立性"
            },
            {
              "key": "C",
              "text": "資料容錯性"
            },
            {
              "key": "D",
              "text": "資料一致性"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "C。完整性、資料獨立性與一致性是資料庫系統的核心特性；容錯可由特定架構提供，但不是此題所列的一般主要特性。",
          "explanation": "資料獨立性是應用程式與資料的邏輯／實體儲存細節解耦。",
          "keyPoints": [
            "資料庫特性"
          ],
          "topic": "資料庫",
          "points": 4,
          "examYear": 106,
          "originalNumber": "二(一)",
          "originalType": "single",
          "originalQuestion": "下列何者不是資料庫系統的主要特性？",
          "referenceAnswer": "C。完整性、資料獨立性與一致性是資料庫系統的核心特性；容錯可由特定架構提供，但不是此題所列的一般主要特性。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "資料獨立性是應用程式與資料的邏輯／實體儲存細節解耦。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "資料庫特性"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "29d2a0658965f15602ef1795af63c65ebdfe1e96a0834e3f6109978b555b502a"
          }
        },
        {
          "id": "106-2.2",
          "number": "二(二)",
          "type": "single",
          "prompt": "下列哪一種是在瀏覽器端執行的程式語言？",
          "options": [
            {
              "key": "A",
              "text": "PHP"
            },
            {
              "key": "B",
              "text": "C#"
            },
            {
              "key": "C",
              "text": "VB Script"
            },
            {
              "key": "D",
              "text": "JavaScript"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D。現代跨瀏覽器標準答案是 JavaScript。VBScript 曾可在舊版 Internet Explorer 客戶端執行，但非通用 Web 標準；本題以單選題意應選 D。",
          "explanation": "考題年代可能讓 VBScript 看似有爭議，作答時可用「現代跨瀏覽器標準」消除疑義。",
          "keyPoints": [
            "JavaScript",
            "瀏覽器端"
          ],
          "topic": "Web",
          "points": 4,
          "examYear": 106,
          "originalNumber": "二(二)",
          "originalType": "single",
          "originalQuestion": "下列哪一種是在瀏覽器端執行的程式語言？",
          "referenceAnswer": "D。現代跨瀏覽器標準答案是 JavaScript。VBScript 曾可在舊版 Internet Explorer 客戶端執行，但非通用 Web 標準；本題以單選題意應選 D。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "考題年代可能讓 VBScript 看似有爭議，作答時可用「現代跨瀏覽器標準」消除疑義。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "JavaScript",
            "瀏覽器端"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6d4a236ed3e64d3ff793bcf51cb7437893821e817b9673e39942d49f0bc14049"
          }
        },
        {
          "id": "106-2.3",
          "number": "二(三)",
          "type": "single",
          "prompt": "下列哪一種軟體或協定不是客戶－伺服器（client-server）架構？",
          "options": [
            {
              "key": "A",
              "text": "Unix shell"
            },
            {
              "key": "B",
              "text": "telnet"
            },
            {
              "key": "C",
              "text": "FTP"
            },
            {
              "key": "D",
              "text": "HTTP"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "A。Unix shell 是本機命令直譯器；Telnet、FTP 與 HTTP 都有明確的 client/server 角色。",
          "explanation": "shell 可啟動網路客戶端，但本身不是該 client-server 協定。",
          "keyPoints": [
            "client-server"
          ],
          "topic": "網路",
          "points": 4,
          "examYear": 106,
          "originalNumber": "二(三)",
          "originalType": "single",
          "originalQuestion": "下列哪一種軟體或協定不是客戶－伺服器（client-server）架構？",
          "referenceAnswer": "A。Unix shell 是本機命令直譯器；Telnet、FTP 與 HTTP 都有明確的 client/server 角色。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "shell 可啟動網路客戶端，但本身不是該 client-server 協定。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "client-server"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b106dcc9c3bb5ff93f0b30263fc4fcde653d4704665e11a9b376e70fd108f55d"
          }
        },
        {
          "id": "106-2.4",
          "number": "二(四)",
          "type": "single",
          "prompt": "下列哪一種網路技術的可傳輸距離最小？",
          "options": [
            {
              "key": "A",
              "text": "3G"
            },
            {
              "key": "B",
              "text": "Bluetooth"
            },
            {
              "key": "C",
              "text": "WiFi"
            },
            {
              "key": "D",
              "text": "WiMAX"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B。Bluetooth 主要用於個人區域網路的短距離通訊；3G、WiFi、WiMAX 的典型覆蓋範圍較大。",
          "explanation": "比較的是典型設計用途與覆蓋範圍，不是特殊高功率設備的極限。",
          "keyPoints": [
            "Bluetooth",
            "PAN"
          ],
          "topic": "無線網路",
          "points": 4,
          "examYear": 106,
          "originalNumber": "二(四)",
          "originalType": "single",
          "originalQuestion": "下列哪一種網路技術的可傳輸距離最小？",
          "referenceAnswer": "B。Bluetooth 主要用於個人區域網路的短距離通訊；3G、WiFi、WiMAX 的典型覆蓋範圍較大。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "比較的是典型設計用途與覆蓋範圍，不是特殊高功率設備的極限。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Bluetooth",
            "PAN"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d6a2f51d93e38923571f5df379349454257e6ee9845b625f2daae78ffdb59fdb"
          }
        },
        {
          "id": "106-2.5",
          "number": "二(五)",
          "type": "single",
          "prompt": "在 Unix 作業系統以 FTP 傳輸 JPEG 影像檔到 Windows，應使用何種傳輸模式？",
          "options": [
            {
              "key": "A",
              "text": "ASCII"
            },
            {
              "key": "B",
              "text": "binary"
            },
            {
              "key": "C",
              "text": "debug"
            },
            {
              "key": "D",
              "text": "idle"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B。JPEG 是二進位檔，必須使用 binary 模式，避免 ASCII 模式轉換換行或控制字元而破壞檔案。",
          "explanation": "ASCII 模式只適合需要跨平台換行轉換的純文字。",
          "keyPoints": [
            "FTP binary"
          ],
          "topic": "網路",
          "points": 4,
          "examYear": 106,
          "originalNumber": "二(五)",
          "originalType": "single",
          "originalQuestion": "在 Unix 作業系統以 FTP 傳輸 JPEG 影像檔到 Windows，應使用何種傳輸模式？",
          "referenceAnswer": "B。JPEG 是二進位檔，必須使用 binary 模式，避免 ASCII 模式轉換換行或控制字元而破壞檔案。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "ASCII 模式只適合需要跨平台換行轉換的純文字。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "FTP binary"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "fd97b8df3e7bf7e50bbfd08a7e9416a59efb9115d7326967520cb72362dd62a2"
          }
        },
        {
          "id": "106-3.1",
          "number": "三(一)",
          "type": "essay",
          "prompt": "寫出能列印河內塔 N 個盤子由 A 搬到 C 的詳細步驟之程式或虛擬碼；B 為暫存柱。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "procedure Hanoi(n, source, auxiliary, target):\n  if n == 1:\n    print source, '->', target\n    return\n  Hanoi(n-1, source, target, auxiliary)\n  print source, '->', target\n  Hanoi(n-1, auxiliary, source, target)\n\n呼叫 Hanoi(N, 'A', 'B', 'C')。遞迴不變量是：先把上方 n-1 片移到輔助柱，再移動最大盤，最後把 n-1 片移到目標柱。",
          "explanation": "三個參數角色會在遞迴呼叫中交換；寫錯順序就會違反大盤不得壓小盤。",
          "keyPoints": [
            "遞迴",
            "source/auxiliary/target"
          ],
          "topic": "遞迴",
          "points": 10,
          "examYear": 106,
          "originalNumber": "三(一)",
          "originalType": "essay",
          "originalQuestion": "寫出能列印河內塔 N 個盤子由 A 搬到 C 的詳細步驟之程式或虛擬碼；B 為暫存柱。",
          "referenceAnswer": "procedure Hanoi(n, source, auxiliary, target):\n  if n == 1:\n    print source, '->', target\n    return\n  Hanoi(n-1, source, target, auxiliary)\n  print source, '->', target\n  Hanoi(n-1, auxiliary, source, target)\n\n呼叫 Hanoi(N, 'A', 'B', 'C')。遞迴不變量是：先把上方 n-1 片移到輔助柱，再移動最大盤，最後把 n-1 片移到目標柱。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "三個參數角色會在遞迴呼叫中交換；寫錯順序就會違反大盤不得壓小盤。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "遞迴",
            "source/auxiliary/target"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "320d51541f5e8adedb3e0bd58a73451b6c8dc6b1aa69bb851c4f3ab3a3336e7c"
          }
        },
        {
          "id": "106-3.2",
          "number": "三(二)",
          "type": "calculation",
          "prompt": "N 個河內塔盤子由 A 搬到 C，最少共需搬幾次？請推導公式。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "令 T(n) 為最少搬動次數。先搬 n-1 片、搬最大盤一次、再搬 n-1 片，所以 T(n)=2T(n-1)+1，T(1)=1。展開得 T(n)=2^n-1。也可用歸納法：若 T(k)=2^k-1，則 T(k+1)=2(2^k-1)+1=2^(k+1)-1。",
          "explanation": "公式與推導都要寫，只有答案通常拿不到滿分。",
          "keyPoints": [
            "T(n)=2T(n-1)+1",
            "2^n-1"
          ],
          "topic": "遞迴",
          "points": 10,
          "examYear": 106,
          "originalNumber": "三(二)",
          "originalType": "calculation",
          "originalQuestion": "N 個河內塔盤子由 A 搬到 C，最少共需搬幾次？請推導公式。",
          "referenceAnswer": "令 T(n) 為最少搬動次數。先搬 n-1 片、搬最大盤一次、再搬 n-1 片，所以 T(n)=2T(n-1)+1，T(1)=1。展開得 T(n)=2^n-1。也可用歸納法：若 T(k)=2^k-1，則 T(k+1)=2(2^k-1)+1=2^(k+1)-1。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "公式與推導都要寫，只有答案通常拿不到滿分。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "T(n)=2T(n-1)+1",
            "2^n-1"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c059abe31828fa18d4fb5d98bc6ecb894a933656eed84167956ed0bd33842d12"
          }
        },
        {
          "id": "106-3.3",
          "number": "三(三)",
          "type": "calculation",
          "prompt": "承上題，N=5 的最短搬動過程中，把盤子搬離開 C 處的動作共有幾次？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "8 次。可依標準遞迴序列計數所有 source=C 的移動。較系統化地，令 A_n、B_n、C_n 分別表示 C 為 source、target、auxiliary 時「從 C 搬離」次數：A_n=A_(n-1)+1+C_(n-1)，B_n=C_(n-1)+B_(n-1)，C_n=B_(n-1)+A_(n-1)，初值 A_1=1、B_1=C_1=0。逐層算到 n=5，原題 C 為 target，B_5=8。",
          "explanation": "題目問的是來源柱為 C 的移動，不是「搬到 C」也不是總次數 31。",
          "keyPoints": [
            "source=C",
            "8 次"
          ],
          "topic": "遞迴",
          "points": 10,
          "examYear": 106,
          "originalNumber": "三(三)",
          "originalType": "calculation",
          "originalQuestion": "承上題，N=5 的最短搬動過程中，把盤子搬離開 C 處的動作共有幾次？",
          "referenceAnswer": "8 次。可依標準遞迴序列計數所有 source=C 的移動。較系統化地，令 A_n、B_n、C_n 分別表示 C 為 source、target、auxiliary 時「從 C 搬離」次數：A_n=A_(n-1)+1+C_(n-1)，B_n=C_(n-1)+B_(n-1)，C_n=B_(n-1)+A_(n-1)，初值 A_1=1、B_1=C_1=0。逐層算到 n=5，原題 C 為 target，B_5=8。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "題目問的是來源柱為 C 的移動，不是「搬到 C」也不是總次數 31。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "source=C",
            "8 次"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "393b12ef4cd7de266b0702743d17e15bbe72fa0c014e83b0471e81e37c2b69fc"
          }
        },
        {
          "id": "106-4",
          "number": "四",
          "type": "essay",
          "prompt": "寫一個程式遊戲：電腦用盡量少的次數猜出人類心中 0 到 100 的整數。電腦每次印一個數；使用者輸入 0 表示猜中、1 表示電腦猜太大、-1 表示電腦猜太小。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "low=0; high=100\nwhile low <= high:\n  guess = floor((low+high)/2)\n  print guess\n  feedback = input()\n  if feedback == 0:\n    print 'I got it right'; break\n  else if feedback == 1:\n    high = guess-1\n  else if feedback == -1:\n    low = guess+1\n  else:\n    print 'invalid feedback'\nif low > high: print 'feedbacks are inconsistent'\n\n這是 binary search，每次把候選集合約減半；101 個可能值最壞需 ceil(log2 101)=7 次。",
          "explanation": "feedback=1 是猜太大，必須縮小 high；方向寫反是最常見錯誤。",
          "keyPoints": [
            "binary search",
            "low/high",
            "最多 7 次"
          ],
          "topic": "演算法",
          "points": 30,
          "examYear": 106,
          "originalNumber": "四",
          "originalType": "essay",
          "originalQuestion": "寫一個程式遊戲：電腦用盡量少的次數猜出人類心中 0 到 100 的整數。電腦每次印一個數；使用者輸入 0 表示猜中、1 表示電腦猜太大、-1 表示電腦猜太小。",
          "referenceAnswer": "low=0; high=100\nwhile low <= high:\n  guess = floor((low+high)/2)\n  print guess\n  feedback = input()\n  if feedback == 0:\n    print 'I got it right'; break\n  else if feedback == 1:\n    high = guess-1\n  else if feedback == -1:\n    low = guess+1\n  else:\n    print 'invalid feedback'\nif low > high: print 'feedbacks are inconsistent'\n\n這是 binary search，每次把候選集合約減半；101 個可能值最壞需 ceil(log2 101)=7 次。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "feedback=1 是猜太大，必須縮小 high；方向寫反是最常見錯誤。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "binary search",
            "low/high",
            "最多 7 次"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "106碩_圖資所_電子計算機概論2.pdf",
            "localPath": "sources/pdfs/106_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b1627f86bbbb3fa8e8d32983930fbda24502e7395369a4d1c82b93f683210734"
          }
        }
      ]
    },
    {
      "year": 105,
      "title": "105 學年度圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "105-1",
          "number": "1",
          "type": "essay",
          "prompt": "解釋下列名詞內涵：Responsive Web Design、Machine Learning、Semantic Web、Virtual Memory Thrashing、NP-Complete Problem、Semaphore。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Responsive Web Design：以流動網格、彈性圖片與 CSS media query，使同一份內容依螢幕寬度與裝置能力重排，兼顧可讀性與操作性。\nMachine Learning：讓模型從資料學習映射或規律，而非逐條硬編規則；包括 supervised、unsupervised、reinforcement learning，須以未見資料評估泛化並防止 overfitting。\nSemantic Web：以 URI、RDF 三元組、ontology（RDFS/OWL）等機器可理解的語意描述資料，使不同來源可連結、推理與重用。\nVirtual Memory Thrashing：行程 working set 超過可用實體頁框，造成 page fault 與換頁暴增、CPU 利用率反降；可降低多工程度、增加記憶體或採 working-set/page-fault-frequency 控制。\nNP-Complete：問題同時屬於 NP，且所有 NP 問題可在多項式時間歸約到它；若任一 NP-complete 問題有多項式時間解，則 P=NP。證明通常分「在 NP」與「由已知 NP-complete 問題歸約」兩步。\nSemaphore：作業系統的同步原語，整數值只能透過原子 wait(P) 與 signal(V) 操作；binary semaphore 可做互斥，counting semaphore 可管理多個同類資源，使用不當可能造成 deadlock 或 starvation。",
          "explanation": "每題需寫機制或用途，不可只給中文翻譯。",
          "keyPoints": [
            "RWD",
            "機器學習泛化",
            "RDF/ontology",
            "thrashing",
            "NP-complete",
            "P/V"
          ],
          "topic": "綜合名詞",
          "points": 30,
          "examYear": 105,
          "originalNumber": "1",
          "originalType": "essay",
          "originalQuestion": "解釋下列名詞內涵：Responsive Web Design、Machine Learning、Semantic Web、Virtual Memory Thrashing、NP-Complete Problem、Semaphore。",
          "referenceAnswer": "Responsive Web Design：以流動網格、彈性圖片與 CSS media query，使同一份內容依螢幕寬度與裝置能力重排，兼顧可讀性與操作性。\nMachine Learning：讓模型從資料學習映射或規律，而非逐條硬編規則；包括 supervised、unsupervised、reinforcement learning，須以未見資料評估泛化並防止 overfitting。\nSemantic Web：以 URI、RDF 三元組、ontology（RDFS/OWL）等機器可理解的語意描述資料，使不同來源可連結、推理與重用。\nVirtual Memory Thrashing：行程 working set 超過可用實體頁框，造成 page fault 與換頁暴增、CPU 利用率反降；可降低多工程度、增加記憶體或採 working-set/page-fault-frequency 控制。\nNP-Complete：問題同時屬於 NP，且所有 NP 問題可在多項式時間歸約到它；若任一 NP-complete 問題有多項式時間解，則 P=NP。證明通常分「在 NP」與「由已知 NP-complete 問題歸約」兩步。\nSemaphore：作業系統的同步原語，整數值只能透過原子 wait(P) 與 signal(V) 操作；binary semaphore 可做互斥，counting semaphore 可管理多個同類資源，使用不當可能造成 deadlock 或 starvation。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "每題需寫機制或用途，不可只給中文翻譯。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "RWD",
            "機器學習泛化",
            "RDF/ontology",
            "thrashing",
            "NP-complete",
            "P/V"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b13d64da66ed55c8ff134f6ce8c06d1fea1bbad849eb3a44c427d7638958e303"
          }
        },
        {
          "id": "105-2.1",
          "number": "2.1",
          "type": "short",
          "prompt": "依圖中 data={\"employees\":[{\"firstName\":\"John\",...},{\"firstName\":\"Anna\",...},{\"firstName\":\"Peter\",\"lastName\":\"Jones\"}]}，寫出可存取 firstName 為 Peter 這項資料的程式碼。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "JavaScript 可寫 data.employees[2].firstName，或 data[\"employees\"][2][\"firstName\"]，結果為 \"Peter\"。陣列索引由 0 起算。",
          "explanation": "先取 employees 陣列，再取索引 2 的物件，最後取 firstName 欄位。",
          "keyPoints": [
            "object",
            "array index"
          ],
          "topic": "JSON",
          "points": 4,
          "examYear": 105,
          "originalNumber": "2.1",
          "originalType": "short",
          "originalQuestion": "依圖中 data={\"employees\":[{\"firstName\":\"John\",...},{\"firstName\":\"Anna\",...},{\"firstName\":\"Peter\",\"lastName\":\"Jones\"}]}，寫出可存取 firstName 為 Peter 這項資料的程式碼。",
          "referenceAnswer": "JavaScript 可寫 data.employees[2].firstName，或 data[\"employees\"][2][\"firstName\"]，結果為 \"Peter\"。陣列索引由 0 起算。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "先取 employees 陣列，再取索引 2 的物件，最後取 firstName 欄位。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "object",
            "array index"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d78b20e26464cd3fb4438d7e6587a1a8adf91a5f57fb42ddc6b10a55fb41531a"
          }
        },
        {
          "id": "105-2.2",
          "number": "2.2",
          "type": "short",
          "prompt": "相較於 XML，圖 1 所示以大括號、陣列及 key-value 表示 employees 的資料為何種格式？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "JSON（JavaScript Object Notation）。它以 object、array、string、number、boolean、null 組成，常用於 Web API 資料交換。",
          "explanation": "JSON 名稱雖源自 JavaScript，但可被各種語言解析。",
          "keyPoints": [
            "JSON"
          ],
          "topic": "資料格式",
          "points": 3,
          "examYear": 105,
          "originalNumber": "2.2",
          "originalType": "short",
          "originalQuestion": "相較於 XML，圖 1 所示以大括號、陣列及 key-value 表示 employees 的資料為何種格式？",
          "referenceAnswer": "JSON（JavaScript Object Notation）。它以 object、array、string、number、boolean、null 組成，常用於 Web API 資料交換。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "JSON 名稱雖源自 JavaScript，但可被各種語言解析。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "JSON"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "72ee2a0803ebb555c65732c7978a1d0734d699e58a97fe72ca9a8e1131ff6ea4"
          }
        },
        {
          "id": "105-2.3",
          "number": "2.3",
          "type": "short",
          "prompt": "在 Python 中，{\"firstName\":\"John\", \"lastName\":\"Doe\"} 稱為什麼資料型態？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "dict（dictionary，字典／映射），由 key-value pairs 組成；可用 person[\"firstName\"] 取值。",
          "explanation": "JSON object 解析進 Python 後通常對應 dict。",
          "keyPoints": [
            "Python dict"
          ],
          "topic": "程式語言",
          "points": 3,
          "examYear": 105,
          "originalNumber": "2.3",
          "originalType": "short",
          "originalQuestion": "在 Python 中，{\"firstName\":\"John\", \"lastName\":\"Doe\"} 稱為什麼資料型態？",
          "referenceAnswer": "dict（dictionary，字典／映射），由 key-value pairs 組成；可用 person[\"firstName\"] 取值。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "JSON object 解析進 Python 後通常對應 dict。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Python dict"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a99562f3533617e6fa07872175cb96ef78b2ffef99e735691a1a881026acb4ca"
          }
        },
        {
          "id": "105-3.1",
          "number": "3.1",
          "type": "short",
          "prompt": "圖 2 的 .en-note td { font-weight: bold; text-align: left; } 是何種程式語言？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "CSS（Cascading Style Sheets，階層式樣式表）。",
          "explanation": "CSS 用 selector 選取元素，再以 property:value 宣告樣式。",
          "keyPoints": [
            "CSS"
          ],
          "topic": "Web",
          "points": 3,
          "examYear": 105,
          "originalNumber": "3.1",
          "originalType": "short",
          "originalQuestion": "圖 2 的 .en-note td { font-weight: bold; text-align: left; } 是何種程式語言？",
          "referenceAnswer": "CSS（Cascading Style Sheets，階層式樣式表）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "CSS 用 selector 選取元素，再以 property:value 宣告樣式。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "CSS"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "623c7006539ec99fac9d5fdc7979f3bbdc540b421fde6fd832a354a52d9822b9"
          }
        },
        {
          "id": "105-3.2",
          "number": "3.2",
          "type": "short",
          "prompt": "說明 CSS 第一行「.en-note td {」的意義。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "這是 descendant selector：選取所有位於 class=\"en-note\" 元素之內的 td 後代元素，並把大括號內樣式套用到它們。點號表示 class，不是 HTML 標籤。",
          "explanation": "中間的空白代表後代關係；若是直接子元素會寫 .en-note > td。",
          "keyPoints": [
            "class selector",
            "descendant selector"
          ],
          "topic": "Web",
          "points": 5,
          "examYear": 105,
          "originalNumber": "3.2",
          "originalType": "short",
          "originalQuestion": "說明 CSS 第一行「.en-note td {」的意義。",
          "referenceAnswer": "這是 descendant selector：選取所有位於 class=\"en-note\" 元素之內的 td 後代元素，並把大括號內樣式套用到它們。點號表示 class，不是 HTML 標籤。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "中間的空白代表後代關係；若是直接子元素會寫 .en-note > td。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "class selector",
            "descendant selector"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "96f6785071df9acdf4fe1273564f12ce65f7e4b2ff9de7e82f9c23e2ebdf1617"
          }
        },
        {
          "id": "105-3.3",
          "number": "3.3",
          "type": "short",
          "prompt": "說明 CSS 第二、三行「font-weight: bold;」及「text-align: left;」的意義。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "font-weight: bold 將文字字重設為粗體；text-align: left 將行內內容在儲存格內靠左對齊。分號分隔宣告。",
          "explanation": "兩行皆作用於前一題 selector 選到的 td。",
          "keyPoints": [
            "font-weight",
            "text-align"
          ],
          "topic": "Web",
          "points": 2,
          "examYear": 105,
          "originalNumber": "3.3",
          "originalType": "short",
          "originalQuestion": "說明 CSS 第二、三行「font-weight: bold;」及「text-align: left;」的意義。",
          "referenceAnswer": "font-weight: bold 將文字字重設為粗體；text-align: left 將行內內容在儲存格內靠左對齊。分號分隔宣告。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "兩行皆作用於前一題 selector 選到的 td。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "font-weight",
            "text-align"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "8ab5aee80249211dd84b513661b8a4e632c9496c0f5b3b0f4dab6762570e7f4c"
          }
        },
        {
          "id": "105-4",
          "number": "4",
          "type": "essay",
          "prompt": "以熟悉的語言或虛擬碼撰寫矩陣轉置函式。例 X=[[12,7],[4,5],[3,8]]，轉置後 Y=[[12,4,3],[7,5,8]]。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "function transpose(X):\n  rows = number of rows in X\n  cols = number of columns in X\n  create Y[cols][rows]\n  for i=0 to rows-1:\n    for j=0 to cols-1:\n      Y[j][i] = X[i][j]\n  return Y\n\n時間 O(rows*cols)，額外輸出空間 O(rows*cols)。實作前應確認各列長度一致。",
          "explanation": "核心是 Y[j][i]=X[i][j]，輸出維度必須由 rows×cols 變為 cols×rows。",
          "keyPoints": [
            "行列互換",
            "Y[j][i]=X[i][j]"
          ],
          "topic": "程式設計",
          "points": 15,
          "examYear": 105,
          "originalNumber": "4",
          "originalType": "essay",
          "originalQuestion": "以熟悉的語言或虛擬碼撰寫矩陣轉置函式。例 X=[[12,7],[4,5],[3,8]]，轉置後 Y=[[12,4,3],[7,5,8]]。",
          "referenceAnswer": "function transpose(X):\n  rows = number of rows in X\n  cols = number of columns in X\n  create Y[cols][rows]\n  for i=0 to rows-1:\n    for j=0 to cols-1:\n      Y[j][i] = X[i][j]\n  return Y\n\n時間 O(rows*cols)，額外輸出空間 O(rows*cols)。實作前應確認各列長度一致。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "核心是 Y[j][i]=X[i][j]，輸出維度必須由 rows×cols 變為 cols×rows。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "行列互換",
            "Y[j][i]=X[i][j]"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "5f25c2fd5a3f4faf6e8434662e0a0806f4f7ea6654d36c3003b66a2154c9946c"
          }
        },
        {
          "id": "105-5",
          "number": "5",
          "type": "essay",
          "prompt": "說明關聯式資料庫（RDBMS）查詢與文本式資訊檢索（text-based Information Retrieval）的異同。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "共同點：都將資料組織、建立索引並依查詢回傳符合需求的結果。\nRDBMS 面對結構化、具 schema 的欄列資料，重視型別、鍵、完整性、ACID 與精確條件；SQL 的 selection/join/aggregation 通常有明確真假結果。\n文本 IR 面對自然語言與大量半／非結構化文件，先斷詞、正規化、去停用詞、stemming，再建 inverted index；查詢與文件多為程度上的相關而非完全匹配，因此以 TF-IDF/BM25 等排序，並以 precision、recall、NDCG 評估。\n兩者可整合：metadata 用 RDBMS 管理，全文欄位交給搜尋引擎索引。",
          "explanation": "得分軸線是資料型態、查詢語意、索引方式、結果排序與評估指標。",
          "keyPoints": [
            "structured vs text",
            "SQL exact match",
            "inverted index",
            "relevance ranking"
          ],
          "topic": "資料庫與資訊檢索",
          "points": 10,
          "examYear": 105,
          "originalNumber": "5",
          "originalType": "essay",
          "originalQuestion": "說明關聯式資料庫（RDBMS）查詢與文本式資訊檢索（text-based Information Retrieval）的異同。",
          "referenceAnswer": "共同點：都將資料組織、建立索引並依查詢回傳符合需求的結果。\nRDBMS 面對結構化、具 schema 的欄列資料，重視型別、鍵、完整性、ACID 與精確條件；SQL 的 selection/join/aggregation 通常有明確真假結果。\n文本 IR 面對自然語言與大量半／非結構化文件，先斷詞、正規化、去停用詞、stemming，再建 inverted index；查詢與文件多為程度上的相關而非完全匹配，因此以 TF-IDF/BM25 等排序，並以 precision、recall、NDCG 評估。\n兩者可整合：metadata 用 RDBMS 管理，全文欄位交給搜尋引擎索引。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "得分軸線是資料型態、查詢語意、索引方式、結果排序與評估指標。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "structured vs text",
            "SQL exact match",
            "inverted index",
            "relevance ranking"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "147b8ab2a89751a4b69b8e18e39f2daff05b610b1e6d899353805fbe4da231fc"
          }
        },
        {
          "id": "105-6",
          "number": "6",
          "type": "essay",
          "prompt": "何謂開放式課程（OpenCourseWare）？何謂磨課師（MOOCs）？二者異同何在？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "OCW 是學校把課綱、講義、影音、作業等課程材料以開放方式發布，重點是內容長期公開與可自學，通常不含正式註冊、師生互動、評量或證書。\nMOOC 是可讓大量學習者線上註冊修讀的完整課程，通常有分週影音、測驗／作業、論壇、進度與評量，部分提供同儕互評或證書，可能有開課期間。\n相同：皆透過網路降低學習門檻、可大規模接觸。不同：OCW 偏「開放教材庫」；MOOC 偏「有學習流程與參與機制的線上課程」。開放授權也須逐案確認，免費不等於一定可任意改作。",
          "explanation": "用「材料」對「課程服務」最容易清楚作答。",
          "keyPoints": [
            "OCW 教材",
            "MOOC 修課流程",
            "互動評量"
          ],
          "topic": "數位學習",
          "points": 10,
          "examYear": 105,
          "originalNumber": "6",
          "originalType": "essay",
          "originalQuestion": "何謂開放式課程（OpenCourseWare）？何謂磨課師（MOOCs）？二者異同何在？",
          "referenceAnswer": "OCW 是學校把課綱、講義、影音、作業等課程材料以開放方式發布，重點是內容長期公開與可自學，通常不含正式註冊、師生互動、評量或證書。\nMOOC 是可讓大量學習者線上註冊修讀的完整課程，通常有分週影音、測驗／作業、論壇、進度與評量，部分提供同儕互評或證書，可能有開課期間。\n相同：皆透過網路降低學習門檻、可大規模接觸。不同：OCW 偏「開放教材庫」；MOOC 偏「有學習流程與參與機制的線上課程」。開放授權也須逐案確認，免費不等於一定可任意改作。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "用「材料」對「課程服務」最容易清楚作答。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "OCW 教材",
            "MOOC 修課流程",
            "互動評量"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "de710c678671e56ce58be9104c1e48fd2b5a799161d3986f775f8b19c15c8e2f"
          }
        },
        {
          "id": "105-7",
          "number": "7",
          "type": "essay",
          "prompt": "撰寫程式，列印英文文字串中每個英文單字各出現幾次。例字串「to be or not to be to do or not to do to go or not to go」應輸出 to 6、be 2、or 3、not 3、do 2、go 2。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Python：\nfrom collections import Counter\nimport re\n\ndef word_count(text):\n    words = re.findall(r\"[A-Za-z]+(?:'[A-Za-z]+)?\", text.lower())\n    counts = Counter(words)\n    for word, count in counts.items():\n        print(word, count)\n    return counts\n\n衝刺版若不考標點，可直接 text.lower().split()；完整作答應說明大小寫正規化與標點處理。時間複雜度 O(n)。",
          "explanation": "字典／hash map 是核心；每讀一字就做 count[word]=count.get(word,0)+1。",
          "keyPoints": [
            "tokenize",
            "lowercase",
            "hash map",
            "Counter"
          ],
          "topic": "程式設計",
          "points": 15,
          "examYear": 105,
          "originalNumber": "7",
          "originalType": "essay",
          "originalQuestion": "撰寫程式，列印英文文字串中每個英文單字各出現幾次。例字串「to be or not to be to do or not to do to go or not to go」應輸出 to 6、be 2、or 3、not 3、do 2、go 2。",
          "referenceAnswer": "Python：\nfrom collections import Counter\nimport re\n\ndef word_count(text):\n    words = re.findall(r\"[A-Za-z]+(?:'[A-Za-z]+)?\", text.lower())\n    counts = Counter(words)\n    for word, count in counts.items():\n        print(word, count)\n    return counts\n\n衝刺版若不考標點，可直接 text.lower().split()；完整作答應說明大小寫正規化與標點處理。時間複雜度 O(n)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "字典／hash map 是核心；每讀一字就做 count[word]=count.get(word,0)+1。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "tokenize",
            "lowercase",
            "hash map",
            "Counter"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "105碩_圖資所_電子計算機概論7.pdf",
            "localPath": "sources/pdfs/105_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "e7659bf6c00e407a65e6cf9220874ea659c0df1da72db69f4f34af12055b1cd9"
          }
        }
      ]
    },
    {
      "year": 104,
      "title": "104 學年度圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "104-1",
          "number": "1",
          "type": "essay",
          "prompt": "解釋名詞並說明原理或用途：Demand Paging、Virtual Machine、Database Normalization、Proxy Server。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Demand Paging：虛擬記憶體只在頁面首次被存取且不在 RAM 時產生 page fault，再由磁碟載入；可減少初始載入與記憶體占用，但缺頁過多會 thrashing。\nVirtual Machine：以 hypervisor 虛擬出 CPU、記憶體、磁碟與網路，使多個隔離 guest OS 共享同一主機；Type 1 直接在硬體上，Type 2 在 host OS 上。用途包含整併、測試、隔離與快照。\nDatabase Normalization：依函數相依將關聯分解至 1NF、2NF、3NF/BCNF，減少重複與更新異常，要求無損連接並盡量保存相依。\nProxy Server：位於 client 與目的伺服器之間代送請求。forward proxy 代表用戶端，可做存取控制、快取、匿名；reverse proxy 代表後端伺服器，可做 TLS 終止、負載平衡、快取與防護。",
          "explanation": "Proxy 最好補上 forward/reverse 區別；Normalization 要寫異常與無損連接。",
          "keyPoints": [
            "page fault",
            "hypervisor",
            "正規化",
            "forward/reverse proxy"
          ],
          "topic": "綜合名詞",
          "points": 20,
          "examYear": 104,
          "originalNumber": "1",
          "originalType": "essay",
          "originalQuestion": "解釋名詞並說明原理或用途：Demand Paging、Virtual Machine、Database Normalization、Proxy Server。",
          "referenceAnswer": "Demand Paging：虛擬記憶體只在頁面首次被存取且不在 RAM 時產生 page fault，再由磁碟載入；可減少初始載入與記憶體占用，但缺頁過多會 thrashing。\nVirtual Machine：以 hypervisor 虛擬出 CPU、記憶體、磁碟與網路，使多個隔離 guest OS 共享同一主機；Type 1 直接在硬體上，Type 2 在 host OS 上。用途包含整併、測試、隔離與快照。\nDatabase Normalization：依函數相依將關聯分解至 1NF、2NF、3NF/BCNF，減少重複與更新異常，要求無損連接並盡量保存相依。\nProxy Server：位於 client 與目的伺服器之間代送請求。forward proxy 代表用戶端，可做存取控制、快取、匿名；reverse proxy 代表後端伺服器，可做 TLS 終止、負載平衡、快取與防護。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Proxy 最好補上 forward/reverse 區別；Normalization 要寫異常與無損連接。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "page fault",
            "hypervisor",
            "正規化",
            "forward/reverse proxy"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "0bce4babd67fa7478b4a9cbb40abc734455e6b58fc62f9f4839a004808180166"
          }
        },
        {
          "id": "104-2",
          "number": "2",
          "type": "calculation",
          "prompt": "將 RGB 色碼 #35A8F4 轉為十進位三元組。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "(53, 168, 244)。R=0x35=3×16+5=53；G=0xA8=10×16+8=168；B=0xF4=15×16+4=244。",
          "explanation": "每兩個十六進位數字是一個 0–255 色彩通道。",
          "keyPoints": [
            "hex",
            "RGB",
            "53,168,244"
          ],
          "topic": "數字系統",
          "points": 5,
          "examYear": 104,
          "originalNumber": "2",
          "originalType": "calculation",
          "originalQuestion": "將 RGB 色碼 #35A8F4 轉為十進位三元組。",
          "referenceAnswer": "(53, 168, 244)。R=0x35=3×16+5=53；G=0xA8=10×16+8=168；B=0xF4=15×16+4=244。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "每兩個十六進位數字是一個 0–255 色彩通道。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "hex",
            "RGB",
            "53,168,244"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "defa041f9ecfc1ea1f15435d5e43daa720feb63754638664532af85fded4d68c"
          }
        },
        {
          "id": "104-3",
          "number": "3",
          "type": "calculation",
          "prompt": "將上一題三個十進位數轉成各 8 位元二進位。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "53 = 00110101；168 = 10101000；244 = 11110100。",
          "explanation": "可直接把每個十六進位 nibble 換成 4 bits：35→0011 0101、A8→1010 1000、F4→1111 0100。",
          "keyPoints": [
            "8-bit binary"
          ],
          "topic": "數字系統",
          "points": 5,
          "examYear": 104,
          "originalNumber": "3",
          "originalType": "calculation",
          "originalQuestion": "將上一題三個十進位數轉成各 8 位元二進位。",
          "referenceAnswer": "53 = 00110101；168 = 10101000；244 = 11110100。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "可直接把每個十六進位 nibble 換成 4 bits：35→0011 0101、A8→1010 1000、F4→1111 0100。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "8-bit binary"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f0664451bff11a1e6e96aad59a095bc114cce68cf339a95ce65574feaeb75930"
          }
        },
        {
          "id": "104-4",
          "number": "4",
          "type": "essay",
          "prompt": "撰寫函式，把字串型態的 RGB 十六進位色碼轉成三個十進位整數。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "function rgbDecimal(rgb):\n  if rgb starts with '#': remove first character\n  if length(rgb) != 6: error\n  r = hexToInt(rgb[0:2])\n  g = hexToInt(rgb[2:4])\n  b = hexToInt(rgb[4:6])\n  if any invalid hex digit: error\n  return (r,g,b)\n\n若不可呼叫內建轉換，hexToInt 對每字元 d 做 value=value*16+digitValue(d)，A–F 對應 10–15。",
          "explanation": "滿分要點：切三組、base 16 轉換、回傳三個 integer、處理 # 與非法輸入。",
          "keyPoints": [
            "substring",
            "base 16",
            "input validation"
          ],
          "topic": "程式設計",
          "points": 15,
          "examYear": 104,
          "originalNumber": "4",
          "originalType": "essay",
          "originalQuestion": "撰寫函式，把字串型態的 RGB 十六進位色碼轉成三個十進位整數。",
          "referenceAnswer": "function rgbDecimal(rgb):\n  if rgb starts with '#': remove first character\n  if length(rgb) != 6: error\n  r = hexToInt(rgb[0:2])\n  g = hexToInt(rgb[2:4])\n  b = hexToInt(rgb[4:6])\n  if any invalid hex digit: error\n  return (r,g,b)\n\n若不可呼叫內建轉換，hexToInt 對每字元 d 做 value=value*16+digitValue(d)，A–F 對應 10–15。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "滿分要點：切三組、base 16 轉換、回傳三個 integer、處理 # 與非法輸入。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "substring",
            "base 16",
            "input validation"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "fd1cef1acb70dcb192805f0e4bbd92dd6cad84bfa35d5e996829735778f96f4c"
          }
        },
        {
          "id": "104-5",
          "number": "5",
          "type": "calculation",
          "prompt": "以 Bubble Sort 將 [5,1,4,2,8] 由小到大排序，寫下每次比較／交換。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Pass 1：\n5 vs 1 → [1,5,4,2,8]\n5 vs 4 → [1,4,5,2,8]\n5 vs 2 → [1,4,2,5,8]\n5 vs 8 → 不換 [1,4,2,5,8]\nPass 2：\n1 vs 4 → 不換；4 vs 2 → [1,2,4,5,8]；4 vs 5 → 不換\nPass 3：1 vs 2、2 vs 4 均不換，整輪無交換即可提前停止。\n結果 [1,2,4,5,8]。若採固定 N-1 輪版本，後續比較亦均不交換。",
          "explanation": "題目要求 each comparison，不能只寫每輪結果；寫出 no swap 也能證明確實比較過。",
          "keyPoints": [
            "相鄰比較",
            "每輪最大值後移",
            "early stop"
          ],
          "topic": "排序",
          "points": 10,
          "examYear": 104,
          "originalNumber": "5",
          "originalType": "calculation",
          "originalQuestion": "以 Bubble Sort 將 [5,1,4,2,8] 由小到大排序，寫下每次比較／交換。",
          "referenceAnswer": "Pass 1：\n5 vs 1 → [1,5,4,2,8]\n5 vs 4 → [1,4,5,2,8]\n5 vs 2 → [1,4,2,5,8]\n5 vs 8 → 不換 [1,4,2,5,8]\nPass 2：\n1 vs 4 → 不換；4 vs 2 → [1,2,4,5,8]；4 vs 5 → 不換\nPass 3：1 vs 2、2 vs 4 均不換，整輪無交換即可提前停止。\n結果 [1,2,4,5,8]。若採固定 N-1 輪版本，後續比較亦均不交換。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "題目要求 each comparison，不能只寫每輪結果；寫出 no swap 也能證明確實比較過。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "相鄰比較",
            "每輪最大值後移",
            "early stop"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "5de623894f86cf9c5f631302976685c2bb249b15be7b53fac4fc71d6cbd6037d"
          }
        },
        {
          "id": "104-6",
          "number": "6",
          "type": "essay",
          "prompt": "為字串「AAABBCCCDDEEFFFE」畫出 Huffman tree。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "頻率為 A=3、B=2、C=3、D=2、E=3、F=3。Huffman 每次合併最小兩權重；一個合法合併方式：B2+D2→4，A3+C3→6，E3+F3→6，BD4+AC6→10，EF6+10→16。若左邊記 0、右邊記 1，可得 E=00、F=01、B=100、D=101、A=110、C=111。因多個權重同為 3，樹與碼字可能不同；只要 prefix-free 且加權長度同為最佳即正確。",
          "explanation": "Huffman tie 可有多解，應列頻率、每次合併權重並說明碼字前綴性。",
          "keyPoints": [
            "frequency",
            "合併最小權重",
            "prefix-free",
            "tie 多解"
          ],
          "topic": "資料壓縮",
          "points": 15,
          "examYear": 104,
          "originalNumber": "6",
          "originalType": "essay",
          "originalQuestion": "為字串「AAABBCCCDDEEFFFE」畫出 Huffman tree。",
          "referenceAnswer": "頻率為 A=3、B=2、C=3、D=2、E=3、F=3。Huffman 每次合併最小兩權重；一個合法合併方式：B2+D2→4，A3+C3→6，E3+F3→6，BD4+AC6→10，EF6+10→16。若左邊記 0、右邊記 1，可得 E=00、F=01、B=100、D=101、A=110、C=111。因多個權重同為 3，樹與碼字可能不同；只要 prefix-free 且加權長度同為最佳即正確。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Huffman tie 可有多解，應列頻率、每次合併權重並說明碼字前綴性。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "frequency",
            "合併最小權重",
            "prefix-free",
            "tie 多解"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "57a889c1336ef29cbd2a9f85d3fa1512cab32f4062d853a35954fa0e6c55299b"
          }
        },
        {
          "id": "104-7",
          "number": "7",
          "type": "essay",
          "prompt": "何謂 Big Data？其 4V 為何？說明可能使用的 Computer Science 技術及如何應用。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Big Data 指資料規模、到達速度或型態複雜度超出單機與傳統工具可有效處理的資料問題；價值不只在「大」，而在能否可靠取得洞察。4V：Volume（量大）、Velocity（產生與處理快）、Variety（結構／半結構／非結構多樣）、Veracity（品質與可信度）。\n技術與用途：分散式儲存 HDFS／object storage 做切分與副本；NoSQL 支援彈性 schema 與水平擴充；MapReduce/Spark 做平行批次分析；Kafka/stream processing 做即時事件；分散式 SQL/columnar format 做互動分析；machine learning 做分類、預測、推薦與異常偵測；visualization 呈現決策資訊。完整答案還要提資料清理、治理、隱私與存取控制。",
          "explanation": "4V 名稱要配具體意義；技術要和實際問題對應。",
          "keyPoints": [
            "Volume",
            "Velocity",
            "Variety",
            "Veracity",
            "distributed computing"
          ],
          "topic": "大數據",
          "points": 15,
          "examYear": 104,
          "originalNumber": "7",
          "originalType": "essay",
          "originalQuestion": "何謂 Big Data？其 4V 為何？說明可能使用的 Computer Science 技術及如何應用。",
          "referenceAnswer": "Big Data 指資料規模、到達速度或型態複雜度超出單機與傳統工具可有效處理的資料問題；價值不只在「大」，而在能否可靠取得洞察。4V：Volume（量大）、Velocity（產生與處理快）、Variety（結構／半結構／非結構多樣）、Veracity（品質與可信度）。\n技術與用途：分散式儲存 HDFS／object storage 做切分與副本；NoSQL 支援彈性 schema 與水平擴充；MapReduce/Spark 做平行批次分析；Kafka/stream processing 做即時事件；分散式 SQL/columnar format 做互動分析；machine learning 做分類、預測、推薦與異常偵測；visualization 呈現決策資訊。完整答案還要提資料清理、治理、隱私與存取控制。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "4V 名稱要配具體意義；技術要和實際問題對應。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Volume",
            "Velocity",
            "Variety",
            "Veracity",
            "distributed computing"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f7c66714b50a665fd10a58b305d46eb2dcc7298567efe77b5b533f01826f9fa6"
          }
        },
        {
          "id": "104-8",
          "number": "8",
          "type": "calculation",
          "prompt": "追蹤題目所列 C 語言河內塔程式。高度 n=4、由 A 搬到 C 時，寫出 printf 的移動序列；一般高度 n 至少需幾次？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "n=4 的 15 次輸出：\n1: disk1 A→B\n2: disk2 A→C\n3: disk1 B→C\n4: disk3 A→B\n5: disk1 C→A\n6: disk2 C→B\n7: disk1 A→B\n8: disk4 A→C\n9: disk1 B→C\n10: disk2 B→A\n11: disk1 C→A\n12: disk3 B→C\n13: disk1 A→B\n14: disk2 A→C\n15: disk1 B→C\n因此最後摘要為「移動 4 層河內塔共需移動 15 次」。一般最少 T(n)=2T(n-1)+1=2^n-1 次。",
          "explanation": "程式的參數順序是 source、auxiliary、target；逐層交換角色後再列印。",
          "keyPoints": [
            "15-step trace",
            "2^n-1"
          ],
          "topic": "遞迴",
          "points": 15,
          "examYear": 104,
          "originalNumber": "8",
          "originalType": "calculation",
          "originalQuestion": "追蹤題目所列 C 語言河內塔程式。高度 n=4、由 A 搬到 C 時，寫出 printf 的移動序列；一般高度 n 至少需幾次？",
          "referenceAnswer": "n=4 的 15 次輸出：\n1: disk1 A→B\n2: disk2 A→C\n3: disk1 B→C\n4: disk3 A→B\n5: disk1 C→A\n6: disk2 C→B\n7: disk1 A→B\n8: disk4 A→C\n9: disk1 B→C\n10: disk2 B→A\n11: disk1 C→A\n12: disk3 B→C\n13: disk1 A→B\n14: disk2 A→C\n15: disk1 B→C\n因此最後摘要為「移動 4 層河內塔共需移動 15 次」。一般最少 T(n)=2T(n-1)+1=2^n-1 次。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "程式的參數順序是 source、auxiliary、target；逐層交換角色後再列印。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "15-step trace",
            "2^n-1"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "104碩_圖資所_電子計算機概論5.pdf",
            "localPath": "sources/pdfs/104_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "209525aa53f8646ef686182eb1f3e36cb54b2155de0141af936f3dbcf780dcba"
          }
        }
      ]
    },
    {
      "year": 103,
      "title": "103 學年度圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "103-1",
          "number": "1",
          "type": "essay",
          "prompt": "What is information architecture? What is bibliomining? Why are they useful for libraries?",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Information architecture（IA）是設計資訊環境的組織、標示、導覽與搜尋系統，使使用者能找到、理解並完成任務；常見工作包括內容盤點、分類架構、metadata、label、navigation、search 與 usability testing。\nBibliomining 是把 data mining 與 bibliometrics／圖書館資料分析結合，從流通、館藏、電子資源使用、查詢紀錄等資料發掘模式，例如借閱關聯、讀者分群、館藏缺口與需求趨勢。\n對圖書館的價值：IA 改善 OPAC／網站可尋性與使用體驗；bibliomining 支援採購、淘汰、空間與服務規劃、推薦與成效評估。實作時必須去識別化、最小化資料並限制用途，避免侵害讀者隱私。",
          "explanation": "答題架構可用「定義－構成－圖書館案例－倫理」四段。",
          "keyPoints": [
            "organization/label/navigation/search",
            "bibliometrics + data mining",
            "館藏與服務決策",
            "隱私"
          ],
          "topic": "圖書資訊科技",
          "points": 15,
          "examYear": 103,
          "originalNumber": "1",
          "originalType": "essay",
          "originalQuestion": "What is information architecture? What is bibliomining? Why are they useful for libraries?",
          "referenceAnswer": "Information architecture（IA）是設計資訊環境的組織、標示、導覽與搜尋系統，使使用者能找到、理解並完成任務；常見工作包括內容盤點、分類架構、metadata、label、navigation、search 與 usability testing。\nBibliomining 是把 data mining 與 bibliometrics／圖書館資料分析結合，從流通、館藏、電子資源使用、查詢紀錄等資料發掘模式，例如借閱關聯、讀者分群、館藏缺口與需求趨勢。\n對圖書館的價值：IA 改善 OPAC／網站可尋性與使用體驗；bibliomining 支援採購、淘汰、空間與服務規劃、推薦與成效評估。實作時必須去識別化、最小化資料並限制用途，避免侵害讀者隱私。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "答題架構可用「定義－構成－圖書館案例－倫理」四段。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "organization/label/navigation/search",
            "bibliometrics + data mining",
            "館藏與服務決策",
            "隱私"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "4dfb5305be523a4ec3603978bf54b7148d9ea7d3751540242445579715501cde"
          }
        },
        {
          "id": "103-2",
          "number": "2",
          "type": "essay",
          "prompt": "What is software engineering? What is structured programming?",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Software engineering 是以系統化、可量測、可重複的方法管理軟體全生命週期，涵蓋需求、架構／設計、實作、測試、部署、維護、版本控制、品質與專案風險，目標是讓大型軟體在成本與時程內可靠、可維護。\nStructured programming 是以 sequence、selection、iteration 三種控制結構與自頂向下模組化取代任意 goto，讓控制流程具有單一入口／出口、較易證明與測試。它是程式設計方法之一；software engineering 的範圍更廣，包含人員、流程、工具與整個生命週期。",
          "explanation": "最後一句明確比較兩者層級，可避免只寫兩個孤立定義。",
          "keyPoints": [
            "software lifecycle",
            "quality",
            "sequence/selection/iteration",
            "modularity"
          ],
          "topic": "軟體工程",
          "points": 10,
          "examYear": 103,
          "originalNumber": "2",
          "originalType": "essay",
          "originalQuestion": "What is software engineering? What is structured programming?",
          "referenceAnswer": "Software engineering 是以系統化、可量測、可重複的方法管理軟體全生命週期，涵蓋需求、架構／設計、實作、測試、部署、維護、版本控制、品質與專案風險，目標是讓大型軟體在成本與時程內可靠、可維護。\nStructured programming 是以 sequence、selection、iteration 三種控制結構與自頂向下模組化取代任意 goto，讓控制流程具有單一入口／出口、較易證明與測試。它是程式設計方法之一；software engineering 的範圍更廣，包含人員、流程、工具與整個生命週期。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "最後一句明確比較兩者層級，可避免只寫兩個孤立定義。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "software lifecycle",
            "quality",
            "sequence/selection/iteration",
            "modularity"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a0e0d026a35125d7ec479fb62ae7896297955b57296f60858b0470173dd3fa64"
          }
        },
        {
          "id": "103-3",
          "number": "3",
          "type": "essay",
          "prompt": "Write a C program to compute the k-th Fibonacci number.",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "假設第 0 項為 0、第 1 項為 1：\nlong long fib(int k) {\n    if (k < 0) { /* invalid */ }\n    long long a=0, b=1;\n    for (int i=0; i<k; ++i) {\n        long long next=a+b;\n        a=b;\n        b=next;\n    }\n    return a;\n}\n\n時間 O(k)、空間 O(1)，比未記憶化遞迴 O(2^k) 更好。若題目把第 1 項定為 0，只需相應調整輸入定義。",
          "explanation": "先聲明 Fibonacci 起始索引，避免第 k 項定義歧義；也可用 recursion，但迭代更有效率。",
          "keyPoints": [
            "base cases",
            "O(k)",
            "O(1) space"
          ],
          "topic": "程式設計",
          "points": 15,
          "examYear": 103,
          "originalNumber": "3",
          "originalType": "essay",
          "originalQuestion": "Write a C program to compute the k-th Fibonacci number.",
          "referenceAnswer": "假設第 0 項為 0、第 1 項為 1：\nlong long fib(int k) {\n    if (k < 0) { /* invalid */ }\n    long long a=0, b=1;\n    for (int i=0; i<k; ++i) {\n        long long next=a+b;\n        a=b;\n        b=next;\n    }\n    return a;\n}\n\n時間 O(k)、空間 O(1)，比未記憶化遞迴 O(2^k) 更好。若題目把第 1 項定為 0，只需相應調整輸入定義。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "先聲明 Fibonacci 起始索引，避免第 k 項定義歧義；也可用 recursion，但迭代更有效率。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "base cases",
            "O(k)",
            "O(1) space"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6c9cddad7d62aa2c382f8e1b7ebd9a864a4dd338aeb40dd95ceeb3d6282fbb35"
          }
        },
        {
          "id": "103-4",
          "number": "4",
          "type": "calculation",
          "prompt": "Procedure A(N)：先 print N；若 N<2 則呼叫 A(N+1)，否則再 print N；最後再 print N。初始 N=0 時輸出序列為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "0, 1, 2, 2, 2, 1, 0。A(2) 因條件為假，會在進入、else、結尾各印一次 2；遞迴返回 A(1) 與 A(0) 後，各再執行其最後一個 print。",
          "explanation": "畫 call stack 並區分「呼叫前」與「返回後」的 print，可避免少印。",
          "keyPoints": [
            "call stack",
            "0 1 2 2 2 1 0"
          ],
          "topic": "程式追蹤",
          "points": 10,
          "examYear": 103,
          "originalNumber": "4",
          "originalType": "calculation",
          "originalQuestion": "Procedure A(N)：先 print N；若 N<2 則呼叫 A(N+1)，否則再 print N；最後再 print N。初始 N=0 時輸出序列為何？",
          "referenceAnswer": "0, 1, 2, 2, 2, 1, 0。A(2) 因條件為假，會在進入、else、結尾各印一次 2；遞迴返回 A(1) 與 A(0) 後，各再執行其最後一個 print。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "畫 call stack 並區分「呼叫前」與「返回後」的 print，可避免少印。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "call stack",
            "0 1 2 2 2 1 0"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "43b90e503e9b799a1b0323f7f706b4424e0aad7fd027130e5a32b3d61e91af59"
          }
        },
        {
          "id": "103-5",
          "number": "5",
          "type": "calculation",
          "prompt": "Procedure A(N)：print N；若 N<3 呼叫 B(4)；最後 print N。Procedure B(N)：print N；呼叫 A(5)；最後 print N。初始呼叫 A(2) 時輸出序列為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "2, 4, 5, 5, 4, 2。A(2) 先印 2 並呼叫 B(4)；B 印 4、呼叫 A(5)；A(5) 條件為假所以印 5、5；回 B 再印 4；回 A(2) 再印 2。",
          "explanation": "A(5) 不會再呼叫 B，因此遞迴會終止。",
          "keyPoints": [
            "2 4 5 5 4 2"
          ],
          "topic": "程式追蹤",
          "points": 10,
          "examYear": 103,
          "originalNumber": "5",
          "originalType": "calculation",
          "originalQuestion": "Procedure A(N)：print N；若 N<3 呼叫 B(4)；最後 print N。Procedure B(N)：print N；呼叫 A(5)；最後 print N。初始呼叫 A(2) 時輸出序列為何？",
          "referenceAnswer": "2, 4, 5, 5, 4, 2。A(2) 先印 2 並呼叫 B(4)；B 印 4、呼叫 A(5)；A(5) 條件為假所以印 5、5；回 B 再印 4；回 A(2) 再印 2。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "A(5) 不會再呼叫 B，因此遞迴會終止。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "2 4 5 5 4 2"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "ac2e5efaef2b2222e7265d75ae42acd58cfdc01ddb5519ce54973e88859d87be"
          }
        },
        {
          "id": "103-6",
          "number": "6",
          "type": "essay",
          "prompt": "舉至少一個臺灣的 Big Data 或 Open Data 服務並說明其功能。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "例：政府資料開放平臺 data.gov.tw 彙整中央與地方機關資料集，提供 CSV、JSON、XML 或 API、資料說明與授權資訊，讓民眾與開發者搜尋及再利用。實例可用交通部即時路況／公車到站資料：服務端持續發布車輛位置、站牌與預估時間，開發者以 API 建立通勤 App、壅塞分析或無障礙行程服務。開放資料重點包括機器可讀格式、穩定識別與 API、更新頻率、metadata、開放授權及品質；涉及個資時仍需去識別與風險控管。",
          "explanation": "只寫服務名稱不夠；要寫資料、提供方式、應用與治理。",
          "keyPoints": [
            "data.gov.tw",
            "machine-readable",
            "API",
            "再利用"
          ],
          "topic": "開放資料",
          "points": 10,
          "examYear": 103,
          "originalNumber": "6",
          "originalType": "essay",
          "originalQuestion": "舉至少一個臺灣的 Big Data 或 Open Data 服務並說明其功能。",
          "referenceAnswer": "例：政府資料開放平臺 data.gov.tw 彙整中央與地方機關資料集，提供 CSV、JSON、XML 或 API、資料說明與授權資訊，讓民眾與開發者搜尋及再利用。實例可用交通部即時路況／公車到站資料：服務端持續發布車輛位置、站牌與預估時間，開發者以 API 建立通勤 App、壅塞分析或無障礙行程服務。開放資料重點包括機器可讀格式、穩定識別與 API、更新頻率、metadata、開放授權及品質；涉及個資時仍需去識別與風險控管。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "只寫服務名稱不夠；要寫資料、提供方式、應用與治理。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "data.gov.tw",
            "machine-readable",
            "API",
            "再利用"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "21cc05295c6e9f7028cd9e3b3096316537f0974858efd03b39210bc31f007c98"
          }
        },
        {
          "id": "103-7",
          "number": "7",
          "type": "essay",
          "prompt": "使用 stackA 與 stackB 實作 queue Q，描述 enqueue 與 dequeue 操作。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "採 amortized O(1) 作法：\nenqueue(x): push x into stackA。\ndequeue(): 若 stackB 為空，反覆把 stackA.pop() push 到 stackB；若此時 stackB 仍空則 queue underflow；否則回傳 stackB.pop()。\n理由：stackA 依到達順序堆疊；倒入 stackB 時順序反轉，最早進入者會在 stackB 頂端，因此符合 FIFO。每個元素最多進出兩個 stack 各一次，單次 dequeue 最壞 O(n)，但一串操作的 amortized cost O(1)。peek 同理只看 stackB 頂端。",
          "explanation": "不必每次 enqueue 都整批搬移；只在 output stack 為空時轉移效率最佳。",
          "keyPoints": [
            "two stacks",
            "FIFO",
            "amortized O(1)"
          ],
          "topic": "資料結構",
          "points": 10,
          "examYear": 103,
          "originalNumber": "7",
          "originalType": "essay",
          "originalQuestion": "使用 stackA 與 stackB 實作 queue Q，描述 enqueue 與 dequeue 操作。",
          "referenceAnswer": "採 amortized O(1) 作法：\nenqueue(x): push x into stackA。\ndequeue(): 若 stackB 為空，反覆把 stackA.pop() push 到 stackB；若此時 stackB 仍空則 queue underflow；否則回傳 stackB.pop()。\n理由：stackA 依到達順序堆疊；倒入 stackB 時順序反轉，最早進入者會在 stackB 頂端，因此符合 FIFO。每個元素最多進出兩個 stack 各一次，單次 dequeue 最壞 O(n)，但一串操作的 amortized cost O(1)。peek 同理只看 stackB 頂端。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "不必每次 enqueue 都整批搬移；只在 output stack 為空時轉移效率最佳。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "two stacks",
            "FIFO",
            "amortized O(1)"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "e03e44394f221391fc56ec9558617cbd8d84e5b8d63672d2412ef11741fa975c"
          }
        },
        {
          "id": "103-8",
          "number": "8",
          "type": "essay",
          "prompt": "What is a digital library? What computer-science-related technologies can be used, and how?",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "數位圖書館是經選擇、組織、描述、保存並透過網路提供的數位物件、metadata、服務與制度，不只是掃描檔案集合。\n可用技術：數位化與 OCR 產生影像／全文；metadata schema、authority control、ontology/linked data 支援描述與語意互通；database/object storage 保存物件與版本；inverted index、NLP、推薦支援全文檢索與探索；OAI-PMH/API 交換與聚合 metadata；persistent identifier 維持引用；checksum、replication、format migration 與備份做長期保存；Web/RWD、accessibility 改善服務；authentication/authorization/DRM 管理權利；加密、稽核與隱私保護讀者及內容。\n流程例：掃描古籍→OCR→人工校正→建立 Dublin Core/METS/ALTO metadata→存入 repository→全文索引→以 IIIF/Web UI 呈現→定期 fixity check。",
          "explanation": "以「徵集／數位化－組織－儲存－檢索－服務－保存－權利」串成完整生命週期。",
          "keyPoints": [
            "digital objects + metadata + services",
            "OCR",
            "IR",
            "interoperability",
            "digital preservation"
          ],
          "topic": "數位圖書館",
          "points": 20,
          "examYear": 103,
          "originalNumber": "8",
          "originalType": "essay",
          "originalQuestion": "What is a digital library? What computer-science-related technologies can be used, and how?",
          "referenceAnswer": "數位圖書館是經選擇、組織、描述、保存並透過網路提供的數位物件、metadata、服務與制度，不只是掃描檔案集合。\n可用技術：數位化與 OCR 產生影像／全文；metadata schema、authority control、ontology/linked data 支援描述與語意互通；database/object storage 保存物件與版本；inverted index、NLP、推薦支援全文檢索與探索；OAI-PMH/API 交換與聚合 metadata；persistent identifier 維持引用；checksum、replication、format migration 與備份做長期保存；Web/RWD、accessibility 改善服務；authentication/authorization/DRM 管理權利；加密、稽核與隱私保護讀者及內容。\n流程例：掃描古籍→OCR→人工校正→建立 Dublin Core/METS/ALTO metadata→存入 repository→全文索引→以 IIIF/Web UI 呈現→定期 fixity check。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "以「徵集／數位化－組織－儲存－檢索－服務－保存－權利」串成完整生命週期。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "digital objects + metadata + services",
            "OCR",
            "IR",
            "interoperability",
            "digital preservation"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "103碩-圖資所-電子計算機概論5.pdf",
            "localPath": "sources/pdfs/103_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d96ef443574dae535fcb5b21545b8a3d5930d77b9e4a60b9b0a18dd65c763689"
          }
        }
      ]
    },
    {
      "year": 102,
      "title": "102 學年度圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "102-1",
          "number": "1",
          "type": "essay",
          "prompt": "解釋名詞：Virtual Machine、Round Robin Scheduling、Run-length Encoding、Denial of Service（DoS）Attack。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Virtual Machine：hypervisor 模擬／虛擬化硬體資源，讓隔離的 guest OS 共用主機，支援整併、快照、移轉與測試。\nRound Robin Scheduling：ready queue 中各 process 依序取得固定 time quantum，未完成就被 preempt 並排到尾端；公平、回應佳，但 quantum 太小增加 context switch，太大則近似 FCFS。\nRun-length Encoding：把連續相同符號寫成「次數＋符號」，如 AAAABB→4A2B；適合長 run 的圖像／資料，對變化頻繁資料可能膨脹，屬 lossless compression。\nDoS Attack：攻擊者耗盡頻寬、連線表、CPU 或應用資源，使合法使用者無法取得服務；DDoS 由多來源協同。防禦含 rate limiting、filtering、CDN/Anycast、資源隔離、WAF 與監控，但需依攻擊層次處理。",
          "explanation": "Round Robin 必寫 time quantum；RLE 要寫適用資料與無損；DoS 要區分目的與防護。",
          "keyPoints": [
            "hypervisor",
            "time quantum",
            "lossless RLE",
            "resource exhaustion"
          ],
          "topic": "綜合名詞",
          "points": 20,
          "examYear": 102,
          "originalNumber": "1",
          "originalType": "essay",
          "originalQuestion": "解釋名詞：Virtual Machine、Round Robin Scheduling、Run-length Encoding、Denial of Service（DoS）Attack。",
          "referenceAnswer": "Virtual Machine：hypervisor 模擬／虛擬化硬體資源，讓隔離的 guest OS 共用主機，支援整併、快照、移轉與測試。\nRound Robin Scheduling：ready queue 中各 process 依序取得固定 time quantum，未完成就被 preempt 並排到尾端；公平、回應佳，但 quantum 太小增加 context switch，太大則近似 FCFS。\nRun-length Encoding：把連續相同符號寫成「次數＋符號」，如 AAAABB→4A2B；適合長 run 的圖像／資料，對變化頻繁資料可能膨脹，屬 lossless compression。\nDoS Attack：攻擊者耗盡頻寬、連線表、CPU 或應用資源，使合法使用者無法取得服務；DDoS 由多來源協同。防禦含 rate limiting、filtering、CDN/Anycast、資源隔離、WAF 與監控，但需依攻擊層次處理。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Round Robin 必寫 time quantum；RLE 要寫適用資料與無損；DoS 要區分目的與防護。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "hypervisor",
            "time quantum",
            "lossless RLE",
            "resource exhaustion"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "815dc0cbaf8d32dbd9dd71fb77b26f6eb186449135ed1f9b9d20caaf4d4160dd"
          }
        },
        {
          "id": "102-2",
          "number": "2",
          "type": "essay",
          "prompt": "規劃一個多人 Web 平臺，可儲存並搜尋自己與朋友在 Facebook 的活動；說明使用的 hardware、OS、middleware、software 或 programming language。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "架構可分五層。入口以 DNS/CDN、HTTPS load balancer 與 Nginx 接收流量；多台 Linux application server 執行 Python Django/FastAPI（或 Node.js），以 stateless API 方便水平擴充。使用者經 Facebook OAuth 授權，後端只依 Graph API 核准的權限與使用者同意擷取資料；背景 worker 透過 queue 執行同步、去重與重試，不抓取未授權的朋友資料。\n資料層以 PostgreSQL 保存 user、permission、activity metadata 與關聯，object storage 保存附件，Elasticsearch 建立全文與時間／人物索引，Redis 做 session/cache。硬體採可擴充 VM/container、資料庫主從／備援、備份與監控。\n搜尋流程：輸入 query→權限過濾→搜尋索引→依相關度／時間排序→只回傳該使用者有權查看的活動。安全面包括 TLS、金鑰放 secret manager、最小權限、加密、audit log、rate limit、刪除／撤回授權流程與 retention policy。重點不是單純「爬資料」，而是 API 合規、隱私隔離及可維運性。",
          "explanation": "高分答案要把元件與用途連起來，並處理 OAuth、權限與隱私；硬體名稱堆砌不夠。",
          "keyPoints": [
            "load balancer/app/database/search",
            "OAuth/API",
            "queue",
            "privacy authorization",
            "scaling"
          ],
          "topic": "系統設計",
          "points": 15,
          "examYear": 102,
          "originalNumber": "2",
          "originalType": "essay",
          "originalQuestion": "規劃一個多人 Web 平臺，可儲存並搜尋自己與朋友在 Facebook 的活動；說明使用的 hardware、OS、middleware、software 或 programming language。",
          "referenceAnswer": "架構可分五層。入口以 DNS/CDN、HTTPS load balancer 與 Nginx 接收流量；多台 Linux application server 執行 Python Django/FastAPI（或 Node.js），以 stateless API 方便水平擴充。使用者經 Facebook OAuth 授權，後端只依 Graph API 核准的權限與使用者同意擷取資料；背景 worker 透過 queue 執行同步、去重與重試，不抓取未授權的朋友資料。\n資料層以 PostgreSQL 保存 user、permission、activity metadata 與關聯，object storage 保存附件，Elasticsearch 建立全文與時間／人物索引，Redis 做 session/cache。硬體採可擴充 VM/container、資料庫主從／備援、備份與監控。\n搜尋流程：輸入 query→權限過濾→搜尋索引→依相關度／時間排序→只回傳該使用者有權查看的活動。安全面包括 TLS、金鑰放 secret manager、最小權限、加密、audit log、rate limit、刪除／撤回授權流程與 retention policy。重點不是單純「爬資料」，而是 API 合規、隱私隔離及可維運性。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "高分答案要把元件與用途連起來，並處理 OAuth、權限與隱私；硬體名稱堆砌不夠。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "load balancer/app/database/search",
            "OAuth/API",
            "queue",
            "privacy authorization",
            "scaling"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "7a03712d3f6de06702e2c0c2871ac679453aacbefb0fdf2662ed03d2209c91c8"
          }
        },
        {
          "id": "102-3",
          "number": "3",
          "type": "essay",
          "prompt": "以例子說明 dictionary（map／associative array）與 array（或 list）的差異。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Array/list 是依位置排列的序列，例如 scores=[80,95,70]，以 scores[1] 取第二項 95；index 通常是 0..n-1，允許重複值並保留順序，array 常為連續同型資料，list 則視語言而定。\nDictionary 儲存唯一 key 到 value 的映射，例如 score={\"Amy\":80,\"Bob\":95}，以 score[\"Bob\"] 取 95；key 不必是連續整數，底層常用 hash table（平均查找 O(1)）或 tree（O(log n)）。兩者都可迭代，但 dictionary 的核心語意是按 key 存取，list 的核心是按位置／順序存取。",
          "explanation": "不要只說括號不同；要比較存取鍵、順序、重複與典型複雜度。",
          "keyPoints": [
            "index vs key",
            "sequence vs mapping",
            "unique key"
          ],
          "topic": "資料結構",
          "points": 5,
          "examYear": 102,
          "originalNumber": "3",
          "originalType": "essay",
          "originalQuestion": "以例子說明 dictionary（map／associative array）與 array（或 list）的差異。",
          "referenceAnswer": "Array/list 是依位置排列的序列，例如 scores=[80,95,70]，以 scores[1] 取第二項 95；index 通常是 0..n-1，允許重複值並保留順序，array 常為連續同型資料，list 則視語言而定。\nDictionary 儲存唯一 key 到 value 的映射，例如 score={\"Amy\":80,\"Bob\":95}，以 score[\"Bob\"] 取 95；key 不必是連續整數，底層常用 hash table（平均查找 O(1)）或 tree（O(log n)）。兩者都可迭代，但 dictionary 的核心語意是按 key 存取，list 的核心是按位置／順序存取。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "不要只說括號不同；要比較存取鍵、順序、重複與典型複雜度。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "index vs key",
            "sequence vs mapping",
            "unique key"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "fd7423d86211f807064bc78c847dc1e2fa1138bf93a4a4b3afca655003e78cb3"
          }
        },
        {
          "id": "102-4",
          "number": "4",
          "type": "essay",
          "prompt": "以熟悉的程式語言列出盡可能多的 String operations，註明語言並簡述每個函式。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "以 Python 為例：len(s) 長度；s[i]／s[a:b] 索引與切片；s+t 串接；s*n 重複；x in s 成員／子字串；s.find(x) 找位置、找不到回 -1；s.index(x) 找不到丟例外；s.count(x) 計數；s.startswith/endswith 判斷前後綴；s.lower/upper/casefold 大小寫正規化；s.strip/lstrip/rstrip 去除首尾字元；s.split(sep) 切成 list；sep.join(items) 串接；s.replace(old,new) 取代；s.isdigit/isalpha/isalnum 類別判斷；s.format(...) 或 f-string 格式化；str(x) 轉字串；int(s) 解析整數；re.search/findall/sub 做 regular expression 搜尋、擷取、取代。Python string immutable，這些轉換通常回傳新字串。",
          "explanation": "依「取得、搜尋、轉換、切割／合併、驗證、格式化」分類，易寫得完整且有條理。",
          "keyPoints": [
            "Python",
            "immutable",
            "search/transform/split/join/format"
          ],
          "topic": "程式語言",
          "points": 10,
          "examYear": 102,
          "originalNumber": "4",
          "originalType": "essay",
          "originalQuestion": "以熟悉的程式語言列出盡可能多的 String operations，註明語言並簡述每個函式。",
          "referenceAnswer": "以 Python 為例：len(s) 長度；s[i]／s[a:b] 索引與切片；s+t 串接；s*n 重複；x in s 成員／子字串；s.find(x) 找位置、找不到回 -1；s.index(x) 找不到丟例外；s.count(x) 計數；s.startswith/endswith 判斷前後綴；s.lower/upper/casefold 大小寫正規化；s.strip/lstrip/rstrip 去除首尾字元；s.split(sep) 切成 list；sep.join(items) 串接；s.replace(old,new) 取代；s.isdigit/isalpha/isalnum 類別判斷；s.format(...) 或 f-string 格式化；str(x) 轉字串；int(s) 解析整數；re.search/findall/sub 做 regular expression 搜尋、擷取、取代。Python string immutable，這些轉換通常回傳新字串。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "依「取得、搜尋、轉換、切割／合併、驗證、格式化」分類，易寫得完整且有條理。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Python",
            "immutable",
            "search/transform/split/join/format"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "9af730d9311a7fe8b2d671f5c88020867aa39e465192c0645cbdb5631edd4615"
          }
        },
        {
          "id": "102-5",
          "number": "5",
          "type": "essay",
          "prompt": "五位使用者分別對五部電影評分，寫函式比較 taste 並印出最相似的一對。題目表格：U1=[5,4,3,2,1]、U2=[5,5,5,3,4]、U3=[3,3,4,2,1]、U4=[1,4,4,3,2]、U5=[2,3,4,3,2]。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "先明定 similarity metric。用 squared Euclidean distance：\ndef most_similar(ratings):\n    best_pair=None; best=float('inf')\n    for i in range(len(ratings)):\n        for j in range(i+1,len(ratings)):\n            d=sum((a-b)**2 for a,b in zip(ratings[i],ratings[j]))\n            if d<best:\n                best=d; best_pair=(i+1,j+1)\n    print(best_pair, best)\n\n時間 O(U^2*M)、額外空間 O(1)。依題目實際數字，最小平方距離是 U4 與 U5 的 2；題幹所稱 U1 與 U2『最相似』與標準 Euclidean／Manhattan／cosine／Pearson 的完整表格計算並不一致，因此正式作答應聲明評量方式，不應硬編 pair。若題目只要求示範，可說 U1/U2 是一組相似例子。",
          "explanation": "這題的關鍵是把「相似」操作化；沒有 metric 就無法客觀判定。指出題表與提示的不一致是嚴謹作法。",
          "keyPoints": [
            "pairwise comparison",
            "distance metric",
            "O(U^2M)",
            "題幹提示有歧義"
          ],
          "topic": "推薦系統",
          "points": 10,
          "examYear": 102,
          "originalNumber": "5",
          "originalType": "essay",
          "originalQuestion": "五位使用者分別對五部電影評分，寫函式比較 taste 並印出最相似的一對。題目表格：U1=[5,4,3,2,1]、U2=[5,5,5,3,4]、U3=[3,3,4,2,1]、U4=[1,4,4,3,2]、U5=[2,3,4,3,2]。",
          "referenceAnswer": "先明定 similarity metric。用 squared Euclidean distance：\ndef most_similar(ratings):\n    best_pair=None; best=float('inf')\n    for i in range(len(ratings)):\n        for j in range(i+1,len(ratings)):\n            d=sum((a-b)**2 for a,b in zip(ratings[i],ratings[j]))\n            if d<best:\n                best=d; best_pair=(i+1,j+1)\n    print(best_pair, best)\n\n時間 O(U^2*M)、額外空間 O(1)。依題目實際數字，最小平方距離是 U4 與 U5 的 2；題幹所稱 U1 與 U2『最相似』與標準 Euclidean／Manhattan／cosine／Pearson 的完整表格計算並不一致，因此正式作答應聲明評量方式，不應硬編 pair。若題目只要求示範，可說 U1/U2 是一組相似例子。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "這題的關鍵是把「相似」操作化；沒有 metric 就無法客觀判定。指出題表與提示的不一致是嚴謹作法。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "pairwise comparison",
            "distance metric",
            "O(U^2M)",
            "題幹提示有歧義"
          ],
          "subject": "人工智慧與資料科學",
          "subjectId": "ai-data-science",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b78b9c12696436540eebb0eea4f5423bea6c0114435afa149f631383327990b7"
          }
        },
        {
          "id": "102-6",
          "number": "6",
          "type": "essay",
          "prompt": "以任意程式語言計算 N>=2 的 N! 並列印結果，須註明語言。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Python：\ndef factorial(n):\n    if not isinstance(n,int) or n<2:\n        raise ValueError('n must be an integer >= 2')\n    result=1\n    for k in range(2,n+1):\n        result*=k\n    return result\n\nn=int(input())\nprint(factorial(n))\n\n迴圈不變量：每次處理完 k 後 result=k!；時間 O(n)，額外空間 O(1)。實務上要注意固定寬度整數 overflow，Python 整數可自動擴展。",
          "explanation": "迭代版避免大型 n 造成遞迴深度；題目限制 n>=2，但仍可做輸入驗證。",
          "keyPoints": [
            "factorial",
            "loop invariant",
            "overflow"
          ],
          "topic": "程式設計",
          "points": 20,
          "examYear": 102,
          "originalNumber": "6",
          "originalType": "essay",
          "originalQuestion": "以任意程式語言計算 N>=2 的 N! 並列印結果，須註明語言。",
          "referenceAnswer": "Python：\ndef factorial(n):\n    if not isinstance(n,int) or n<2:\n        raise ValueError('n must be an integer >= 2')\n    result=1\n    for k in range(2,n+1):\n        result*=k\n    return result\n\nn=int(input())\nprint(factorial(n))\n\n迴圈不變量：每次處理完 k 後 result=k!；時間 O(n)，額外空間 O(1)。實務上要注意固定寬度整數 overflow，Python 整數可自動擴展。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "迭代版避免大型 n 造成遞迴深度；題目限制 n>=2，但仍可做輸入驗證。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "factorial",
            "loop invariant",
            "overflow"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "75234839e6370204df266f7b28d3e18540ad32401e83e43c9e049c8acbc02f43"
          }
        },
        {
          "id": "102-7",
          "number": "7",
          "type": "essay",
          "prompt": "資料庫設計中何謂 Normalization？目的與時機為何？試舉例。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "正規化是依 functional dependency 把關聯分解成較小關聯，使每個事實只在適當位置表達。目的為減少冗餘，避免 update、insert、delete anomaly，提升完整性。1NF 要求欄位原子化；2NF 消除非鍵屬性對複合鍵的部分相依；3NF 消除非鍵屬性的遞移相依，BCNF 更要求每個 determinant 都是 superkey。\n例：Order(OrderID,CustomerID,CustomerName,ProductID,ProductName,Qty) 會重複顧客與產品名稱。可分 Customer(CustomerID,Name)、Product(ProductID,Name)、Order(OrderID,CustomerID)、OrderLine(OrderID,ProductID,Qty)，以 PK/FK 連結。\n時機是在需求與 dependency 釐清後的邏輯設計階段；高讀取量情境可在量測後 denormalize，但需補償一致性風險。",
          "explanation": "例子要指出原表異常與分解後的鍵；不要只背 1NF/2NF/3NF 名稱。",
          "keyPoints": [
            "functional dependency",
            "anomalies",
            "1NF/2NF/3NF",
            "lossless decomposition"
          ],
          "topic": "資料庫",
          "points": 10,
          "examYear": 102,
          "originalNumber": "7",
          "originalType": "essay",
          "originalQuestion": "資料庫設計中何謂 Normalization？目的與時機為何？試舉例。",
          "referenceAnswer": "正規化是依 functional dependency 把關聯分解成較小關聯，使每個事實只在適當位置表達。目的為減少冗餘，避免 update、insert、delete anomaly，提升完整性。1NF 要求欄位原子化；2NF 消除非鍵屬性對複合鍵的部分相依；3NF 消除非鍵屬性的遞移相依，BCNF 更要求每個 determinant 都是 superkey。\n例：Order(OrderID,CustomerID,CustomerName,ProductID,ProductName,Qty) 會重複顧客與產品名稱。可分 Customer(CustomerID,Name)、Product(ProductID,Name)、Order(OrderID,CustomerID)、OrderLine(OrderID,ProductID,Qty)，以 PK/FK 連結。\n時機是在需求與 dependency 釐清後的邏輯設計階段；高讀取量情境可在量測後 denormalize，但需補償一致性風險。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "例子要指出原表異常與分解後的鍵；不要只背 1NF/2NF/3NF 名稱。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "functional dependency",
            "anomalies",
            "1NF/2NF/3NF",
            "lossless decomposition"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "8d74b65ed9668874958f31192c23f23277c127109733d684d35f523b7a071137"
          }
        },
        {
          "id": "102-8",
          "number": "8",
          "type": "essay",
          "prompt": "以 ER-Diagram 分析便利商店發票的開立。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "可畫成：STORE(StoreID PK, Name, Address) 1—N INVOICE(InvoiceNo PK, DateTime, StoreID FK, ClerkID FK, MemberID FK nullable, Tax, Total)；CLERK(ClerkID PK, StoreID FK, Name) 1—N INVOICE；INVOICE 1—N INVOICE_LINE(InvoiceNo PK/FK, LineNo PK, ProductID FK, Qty, UnitPrice, Discount, LineAmount)；PRODUCT(ProductID PK, Name, TaxType, ListPrice) 1—N INVOICE_LINE；MEMBER(MemberID PK,...) 0..1—N INVOICE；PAYMENT(PaymentID PK, InvoiceNo FK, Method, Amount) 可讓一張發票有一或多筆支付。\nINVOICE 與 PRODUCT 原為 M:N，必須由具數量與成交價的 associative entity INVOICE_LINE 拆解。Total 可由明細加總推導；但若為稽核快照可保存成交價、折扣與總額。圖上要標 PK、FK、cardinality 與 optionality。",
          "explanation": "最大得分點是把發票與商品的 M:N 關係拆成明細，並將 Qty/UnitPrice 放在明細而非商品。",
          "keyPoints": [
            "Invoice",
            "InvoiceLine",
            "Product",
            "1:N",
            "M:N resolution"
          ],
          "topic": "資料庫設計",
          "points": 10,
          "examYear": 102,
          "originalNumber": "8",
          "originalType": "essay",
          "originalQuestion": "以 ER-Diagram 分析便利商店發票的開立。",
          "referenceAnswer": "可畫成：STORE(StoreID PK, Name, Address) 1—N INVOICE(InvoiceNo PK, DateTime, StoreID FK, ClerkID FK, MemberID FK nullable, Tax, Total)；CLERK(ClerkID PK, StoreID FK, Name) 1—N INVOICE；INVOICE 1—N INVOICE_LINE(InvoiceNo PK/FK, LineNo PK, ProductID FK, Qty, UnitPrice, Discount, LineAmount)；PRODUCT(ProductID PK, Name, TaxType, ListPrice) 1—N INVOICE_LINE；MEMBER(MemberID PK,...) 0..1—N INVOICE；PAYMENT(PaymentID PK, InvoiceNo FK, Method, Amount) 可讓一張發票有一或多筆支付。\nINVOICE 與 PRODUCT 原為 M:N，必須由具數量與成交價的 associative entity INVOICE_LINE 拆解。Total 可由明細加總推導；但若為稽核快照可保存成交價、折扣與總額。圖上要標 PK、FK、cardinality 與 optionality。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "最大得分點是把發票與商品的 M:N 關係拆成明細，並將 Qty/UnitPrice 放在明細而非商品。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Invoice",
            "InvoiceLine",
            "Product",
            "1:N",
            "M:N resolution"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "03電子計算機概論.pdf",
            "localPath": "sources/pdfs/102_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "2a747137a639c1f7a71dea365b9d46fcaf75532acbddc162e6947102dbd0a588"
          }
        }
      ]
    },
    {
      "year": 99,
      "title": "99 學年度臺師大圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "99-1-1",
          "number": "1(1)",
          "type": "short",
          "prompt": "______ 文字編碼規格保證提供了足夠的字元來涵蓋世界上所有的語言。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Unicode（萬國碼／統一碼）。",
          "explanation": "Unicode 為每個字元配置跨平台的碼位；UTF-8、UTF-16 是常見的編碼方式。不要把 Unicode 與 UTF-8 當成完全相同的概念。",
          "keyPoints": [
            "Unicode",
            "碼位",
            "多語文"
          ],
          "topic": "字元編碼",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(1)",
          "originalType": "short",
          "originalQuestion": "______ 文字編碼規格保證提供了足夠的字元來涵蓋世界上所有的語言。",
          "referenceAnswer": "Unicode（萬國碼／統一碼）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Unicode 為每個字元配置跨平台的碼位；UTF-8、UTF-16 是常見的編碼方式。不要把 Unicode 與 UTF-8 當成完全相同的概念。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Unicode",
            "碼位",
            "多語文"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6a60fb1bb90f4b953ced03aecf19079907f6e290a1fe4bba38fb426d197075ef"
          }
        },
        {
          "id": "99-1-2",
          "number": "1(2)",
          "type": "calculation",
          "prompt": "-47 的 8-Bit 二補數表示法為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "11010001₂。計算：+47 = 00101111₂，逐位反相得 11010000₂，再加 1 得 11010001₂。",
          "explanation": "8 位元二補數範圍為 -128 至 127；驗算時可將 11010001 反相加 1，得到 00101111（47）。",
          "keyPoints": [
            "00101111",
            "反相",
            "加一",
            "11010001"
          ],
          "topic": "資料表示",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(2)",
          "originalType": "calculation",
          "originalQuestion": "-47 的 8-Bit 二補數表示法為何？",
          "referenceAnswer": "11010001₂。計算：+47 = 00101111₂，逐位反相得 11010000₂，再加 1 得 11010001₂。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "8 位元二補數範圍為 -128 至 127；驗算時可將 11010001 反相加 1，得到 00101111（47）。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "00101111",
            "反相",
            "加一",
            "11010001"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a999219b0a6549821786260fad8f19ba7081a7c66b30f9b8f5abc738de484e45"
          }
        },
        {
          "id": "99-1-3",
          "number": "1(3)",
          "type": "short",
          "prompt": "______ 是會感染電腦中其他合法程式的寄生程式，具有自我複製能力，並可能對受害者系統造成傷害。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "電腦病毒（computer virus）。",
          "explanation": "病毒須依附宿主檔案或程式並複製感染；蠕蟲則通常可獨立經網路傳播。",
          "keyPoints": [
            "病毒",
            "依附宿主",
            "自我複製"
          ],
          "topic": "資訊安全",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(3)",
          "originalType": "short",
          "originalQuestion": "______ 是會感染電腦中其他合法程式的寄生程式，具有自我複製能力，並可能對受害者系統造成傷害。",
          "referenceAnswer": "電腦病毒（computer virus）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "病毒須依附宿主檔案或程式並複製感染；蠕蟲則通常可獨立經網路傳播。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "病毒",
            "依附宿主",
            "自我複製"
          ],
          "subject": "資訊安全",
          "subjectId": "information-security",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f0ac1daca7b9caee4ba2c6903bd0df31c2af2b84c2838f8fedce379cc0a2ca48"
          }
        },
        {
          "id": "99-1-4",
          "number": "1(4)",
          "type": "short",
          "prompt": "很多企業建立 ______ 以控制進入電腦網路的人並保護其網路；它允許外人進入公共區域，但阻擋未經許可者進入私有網路。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "防火牆（firewall）。",
          "explanation": "防火牆依規則檢查與允許／拒絕網路流量，可位於網路邊界或主機上；它不是所有資安問題的單一解方。",
          "keyPoints": [
            "防火牆",
            "存取控制",
            "流量規則"
          ],
          "topic": "資訊安全",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(4)",
          "originalType": "short",
          "originalQuestion": "很多企業建立 ______ 以控制進入電腦網路的人並保護其網路；它允許外人進入公共區域，但阻擋未經許可者進入私有網路。",
          "referenceAnswer": "防火牆（firewall）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "防火牆依規則檢查與允許／拒絕網路流量，可位於網路邊界或主機上；它不是所有資安問題的單一解方。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "防火牆",
            "存取控制",
            "流量規則"
          ],
          "subject": "資訊安全",
          "subjectId": "information-security",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "36efa3a1381085060b412807e0425bdda729e711b98793c3ce5c496923fbf2ac"
          }
        },
        {
          "id": "99-1-5",
          "number": "1(5)",
          "type": "calculation",
          "prompt": "資訊檢索系統中與主題相關的文獻有 75 篇；系統傳回 45 篇，其中 30 篇相關。求查全率（Recall）與查準率（Precision）。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Recall = 30/75 = 0.40 = 40%；Precision = 30/45 = 2/3 ≈ 66.7%。",
          "explanation": "Recall 的分母是『全部相關文獻』；Precision 的分母是『全部檢索結果』。考場最常見失分是把兩個分母對調。",
          "keyPoints": [
            "Recall=相關且取回/全部相關",
            "Precision=相關且取回/全部取回",
            "40%",
            "66.7%"
          ],
          "topic": "資訊檢索",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(5)",
          "originalType": "calculation",
          "originalQuestion": "資訊檢索系統中與主題相關的文獻有 75 篇；系統傳回 45 篇，其中 30 篇相關。求查全率（Recall）與查準率（Precision）。",
          "referenceAnswer": "Recall = 30/75 = 0.40 = 40%；Precision = 30/45 = 2/3 ≈ 66.7%。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Recall 的分母是『全部相關文獻』；Precision 的分母是『全部檢索結果』。考場最常見失分是把兩個分母對調。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Recall=相關且取回/全部相關",
            "Precision=相關且取回/全部取回",
            "40%",
            "66.7%"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f78ebb7b0dd73f265afbe750a353176794a9ac70232fdcb732b4f9e7a83c3bfa"
          }
        },
        {
          "id": "99-1-6",
          "number": "1(6)",
          "type": "short",
          "prompt": "具有後進先出（Last in First out）特性的資料結構稱為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "堆疊（stack）。",
          "explanation": "堆疊以 push 加入、pop 取出；最後壓入的元素最先被取出。",
          "keyPoints": [
            "Stack",
            "LIFO",
            "push/pop"
          ],
          "topic": "資料結構",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(6)",
          "originalType": "short",
          "originalQuestion": "具有後進先出（Last in First out）特性的資料結構稱為何？",
          "referenceAnswer": "堆疊（stack）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "堆疊以 push 加入、pop 取出；最後壓入的元素最先被取出。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Stack",
            "LIFO",
            "push/pop"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "26b7a67fbc79ee514e85e2cc83721ed5debdd7da03e9ae5d35765a6af959c192"
          }
        },
        {
          "id": "99-1-7",
          "number": "1(7)",
          "type": "short",
          "prompt": "將 Θ(n²)、Θ(lg n)、Θ(n lg n)、Θ(lg lg n) 依執行效率由高至低排列。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "Θ(lg lg n) → Θ(lg n) → Θ(n lg n) → Θ(n²)。",
          "explanation": "當 n 足夠大時，成長率愈小代表所需時間增加得愈慢，也就是效率愈高。",
          "keyPoints": [
            "lg lg n",
            "lg n",
            "n lg n",
            "n²"
          ],
          "topic": "演算法複雜度",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(7)",
          "originalType": "short",
          "originalQuestion": "將 Θ(n²)、Θ(lg n)、Θ(n lg n)、Θ(lg lg n) 依執行效率由高至低排列。",
          "referenceAnswer": "Θ(lg lg n) → Θ(lg n) → Θ(n lg n) → Θ(n²)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "當 n 足夠大時，成長率愈小代表所需時間增加得愈慢，也就是效率愈高。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "lg lg n",
            "lg n",
            "n lg n",
            "n²"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "0075291767710cdc1db74d064f05569c7d2dc95eef3f23a361cb8bd46fe9bd78"
          }
        },
        {
          "id": "99-1-8",
          "number": "1(8)",
          "type": "short",
          "prompt": "使用掃瞄器將文字文件掃入電腦後，可運用 ______ 技術把影像轉成可編輯文字檔。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "OCR（Optical Character Recognition，光學字元辨識）。",
          "explanation": "掃描只產生影像；OCR 才負責辨認字形並輸出文字。版面複雜、低解析度或罕見字會降低辨識率。",
          "keyPoints": [
            "OCR",
            "影像轉文字",
            "可編輯"
          ],
          "topic": "多媒體與數位化",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(8)",
          "originalType": "short",
          "originalQuestion": "使用掃瞄器將文字文件掃入電腦後，可運用 ______ 技術把影像轉成可編輯文字檔。",
          "referenceAnswer": "OCR（Optical Character Recognition，光學字元辨識）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "掃描只產生影像；OCR 才負責辨認字形並輸出文字。版面複雜、低解析度或罕見字會降低辨識率。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "OCR",
            "影像轉文字",
            "可編輯"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "968f85b45323f2aa384a35c17a20dfdd5a1b3a4a2a2571e086ac8599a8657dac"
          }
        },
        {
          "id": "99-1-9",
          "number": "1(9)",
          "type": "short",
          "prompt": "電腦開機時將作業系統由硬碟載入記憶體的動作稱為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "開機啟動／自舉（booting／bootstrapping）。",
          "explanation": "韌體先執行 POST 與尋找開機裝置，再由 boot loader 載入作業系統核心。",
          "keyPoints": [
            "Booting",
            "Bootstrapping",
            "載入作業系統"
          ],
          "topic": "作業系統",
          "points": null,
          "examYear": 99,
          "originalNumber": "1(9)",
          "originalType": "short",
          "originalQuestion": "電腦開機時將作業系統由硬碟載入記憶體的動作稱為何？",
          "referenceAnswer": "開機啟動／自舉（booting／bootstrapping）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "韌體先執行 POST 與尋找開機裝置，再由 boot loader 載入作業系統核心。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Booting",
            "Bootstrapping",
            "載入作業系統"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:short=2"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "9c649e3fb953b2f102cb896b4911bdfd0454a8c3e38a76be0fdefc1ba1f561dd"
          }
        },
        {
          "id": "99-2",
          "number": "2",
          "type": "essay",
          "prompt": "請闡述資料（Data）、資訊（Information）、知識（Knowledge）、智慧（Wisdom）的涵義及異同。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "可用 DIKW 階層作答：\n1. Data：尚未解釋的符號、量測值或事件紀錄，例如借閱時間、讀者代碼。\n2. Information：資料經整理、加上脈絡後回答『誰、何時、何地、多少』，例如某月借閱量成長 20%。\n3. Knowledge：把資訊與經驗、規則結合，能回答『如何做』，例如判斷成長來自延長開館並據此調整館藏。\n4. Wisdom：結合價值判斷、長期影響與倫理，回答『為何做、是否值得做』，例如在效率、隱私與公平間選擇政策。\n四者不是單純資料量增加，而是脈絡、解釋、可行動性與判斷深度逐層提升；低層是高層的材料，但轉換仍需人的／系統的詮釋。",
          "explanation": "高分答案要有『原始事實→有脈絡→可行動規則→價值判斷』的層次，並用同一案例貫穿。",
          "keyPoints": [
            "DIKW",
            "脈絡",
            "經驗與規則",
            "價值判斷",
            "可行動性"
          ],
          "topic": "資訊與知識管理",
          "points": 10,
          "examYear": 99,
          "originalNumber": "2",
          "originalType": "essay",
          "originalQuestion": "請闡述資料（Data）、資訊（Information）、知識（Knowledge）、智慧（Wisdom）的涵義及異同。",
          "referenceAnswer": "可用 DIKW 階層作答：\n1. Data：尚未解釋的符號、量測值或事件紀錄，例如借閱時間、讀者代碼。\n2. Information：資料經整理、加上脈絡後回答『誰、何時、何地、多少』，例如某月借閱量成長 20%。\n3. Knowledge：把資訊與經驗、規則結合，能回答『如何做』，例如判斷成長來自延長開館並據此調整館藏。\n4. Wisdom：結合價值判斷、長期影響與倫理，回答『為何做、是否值得做』，例如在效率、隱私與公平間選擇政策。\n四者不是單純資料量增加，而是脈絡、解釋、可行動性與判斷深度逐層提升；低層是高層的材料，但轉換仍需人的／系統的詮釋。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "高分答案要有『原始事實→有脈絡→可行動規則→價值判斷』的層次，並用同一案例貫穿。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "DIKW",
            "脈絡",
            "經驗與規則",
            "價值判斷",
            "可行動性"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "26fe7fca57c1d27738ce7cbca24cef92b6c395e333c58216e98bcfe7ab1510ad"
          }
        },
        {
          "id": "99-3",
          "number": "3",
          "type": "essay",
          "prompt": "以快速排序法（Quick Sort）將 25, 13, 38, 10, 69, 50, 66, 21, 55, 48 排序，寫出詳細過程；並說明最佳與最差情況及其時間數量級。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "以下採『每一子陣列第一個元素為 pivot』示範（其他正確 pivot 策略亦可）：\n[25,13,38,10,69,50,66,21,55,48]\n→ [13,10,21] |25| [38,69,50,66,55,48]\n左側： [10] |13| [21]\n右側： [] |38| [69,50,66,55,48]\n再分： [50,66,55,48] |69| []\n→ [48] |50| [66,55]\n→ [55] |66| []\n合併得 [10,13,21,25,38,48,50,55,66,69]。\n最佳情況：每次 pivot 約把資料二等分，遞迴深度 log n，每層總分割成本 n，時間 Θ(n log n)。最差情況：pivot 每次都是最小或最大值，分成 0 與 n-1，時間 Θ(n²)、遞迴深度 n。平均時間亦為 Θ(n log n)。",
          "explanation": "題目未指定 pivot 與 partition 實作，因此實際中間陣列可能不同；只要每次分割邏輯一致且最後排序正確即可。",
          "keyPoints": [
            "pivot",
            "partition",
            "10,13,21,25,38,48,50,55,66,69",
            "最佳 Θ(n log n)",
            "最差 Θ(n²)"
          ],
          "topic": "排序演算法",
          "points": 15,
          "examYear": 99,
          "originalNumber": "3",
          "originalType": "essay",
          "originalQuestion": "以快速排序法（Quick Sort）將 25, 13, 38, 10, 69, 50, 66, 21, 55, 48 排序，寫出詳細過程；並說明最佳與最差情況及其時間數量級。",
          "referenceAnswer": "以下採『每一子陣列第一個元素為 pivot』示範（其他正確 pivot 策略亦可）：\n[25,13,38,10,69,50,66,21,55,48]\n→ [13,10,21] |25| [38,69,50,66,55,48]\n左側： [10] |13| [21]\n右側： [] |38| [69,50,66,55,48]\n再分： [50,66,55,48] |69| []\n→ [48] |50| [66,55]\n→ [55] |66| []\n合併得 [10,13,21,25,38,48,50,55,66,69]。\n最佳情況：每次 pivot 約把資料二等分，遞迴深度 log n，每層總分割成本 n，時間 Θ(n log n)。最差情況：pivot 每次都是最小或最大值，分成 0 與 n-1，時間 Θ(n²)、遞迴深度 n。平均時間亦為 Θ(n log n)。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "題目未指定 pivot 與 partition 實作，因此實際中間陣列可能不同；只要每次分割邏輯一致且最後排序正確即可。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "pivot",
            "partition",
            "10,13,21,25,38,48,50,55,66,69",
            "最佳 Θ(n log n)",
            "最差 Θ(n²)"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c3a1bd8139fcc1a14f4f6d54c9e7776e720487f6fb7f3d0cb3cf1332907712aa"
          }
        },
        {
          "id": "99-4",
          "number": "4",
          "type": "essay",
          "prompt": "解釋瀑布式軟體發展模型（Waterfall Model），並說明其階段及各階段目的。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "瀑布模型是依序完成、以前一階段成果作為下一階段輸入的生命週期模型，主要階段可寫：\n1. 可行性／規劃：釐清目標、範圍、成本、時程與風險。\n2. 需求分析：訪談使用者並形成可驗證的需求規格。\n3. 系統與軟體設計：決定架構、資料庫、介面、模組與安全設計。\n4. 實作與單元測試：撰寫各模組並驗證單一模組。\n5. 整合與系統／驗收測試：整合模組，確認功能、效能與需求符合。\n6. 部署、操作與維護：上線、修錯、調校及因環境變化修改。\n優點是文件與里程碑清楚，適合需求穩定、法規嚴謹的專案；缺點是回饋較晚，需求變更成本高。",
          "explanation": "階段名稱可因教科書略有不同；得分核心是『順序、交付物、審查後再往下』及每階段目的。",
          "keyPoints": [
            "循序階段",
            "需求分析",
            "設計",
            "實作",
            "測試",
            "維護",
            "變更成本高"
          ],
          "topic": "系統分析與設計",
          "points": 10,
          "examYear": 99,
          "originalNumber": "4",
          "originalType": "essay",
          "originalQuestion": "解釋瀑布式軟體發展模型（Waterfall Model），並說明其階段及各階段目的。",
          "referenceAnswer": "瀑布模型是依序完成、以前一階段成果作為下一階段輸入的生命週期模型，主要階段可寫：\n1. 可行性／規劃：釐清目標、範圍、成本、時程與風險。\n2. 需求分析：訪談使用者並形成可驗證的需求規格。\n3. 系統與軟體設計：決定架構、資料庫、介面、模組與安全設計。\n4. 實作與單元測試：撰寫各模組並驗證單一模組。\n5. 整合與系統／驗收測試：整合模組，確認功能、效能與需求符合。\n6. 部署、操作與維護：上線、修錯、調校及因環境變化修改。\n優點是文件與里程碑清楚，適合需求穩定、法規嚴謹的專案；缺點是回饋較晚，需求變更成本高。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "階段名稱可因教科書略有不同；得分核心是『順序、交付物、審查後再往下』及每階段目的。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "循序階段",
            "需求分析",
            "設計",
            "實作",
            "測試",
            "維護",
            "變更成本高"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "5ec8f010b98975afa410d9bf94df225a8105bc0100eaef66198c069186098bdf"
          }
        },
        {
          "id": "99-5",
          "number": "5",
          "type": "essay",
          "prompt": "Employees(Name, Address, CurrentJobID) 與 Jobs(JobID, SkillRating, Department) 先依 CurrentJobID=JobID JOIN，再選 Department='Personnel'，最後投影 Name、Address。此資料庫操作的目的為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "找出『目前職務屬於 Personnel（人事）部門』之所有員工的姓名與地址。SQL 可寫：SELECT e.Name, e.Address FROM Employees e JOIN Jobs j ON e.CurrentJobID = j.JobID WHERE j.Department = 'Personnel';",
          "explanation": "先連接才能由員工的 CurrentJobID 取得職務所屬部門；SELECT（關聯代數的選擇）篩列，PROJECT（投影）取欄。",
          "keyPoints": [
            "JOIN",
            "Personnel",
            "Name",
            "Address",
            "選擇與投影"
          ],
          "topic": "資料庫",
          "points": 5,
          "examYear": 99,
          "originalNumber": "5",
          "originalType": "essay",
          "originalQuestion": "Employees(Name, Address, CurrentJobID) 與 Jobs(JobID, SkillRating, Department) 先依 CurrentJobID=JobID JOIN，再選 Department='Personnel'，最後投影 Name、Address。此資料庫操作的目的為何？",
          "referenceAnswer": "找出『目前職務屬於 Personnel（人事）部門』之所有員工的姓名與地址。SQL 可寫：SELECT e.Name, e.Address FROM Employees e JOIN Jobs j ON e.CurrentJobID = j.JobID WHERE j.Department = 'Personnel';",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "先連接才能由員工的 CurrentJobID 取得職務所屬部門；SELECT（關聯代數的選擇）篩列，PROJECT（投影）取欄。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "JOIN",
            "Personnel",
            "Name",
            "Address",
            "選擇與投影"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "long_prompt:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "cc50c70cec6c75e0da9b902da893ea0ba7257a268d8491a49f29a5a3e7a89378"
          }
        },
        {
          "id": "99-6",
          "number": "6",
          "type": "essay",
          "prompt": "何謂 P2P？何謂 Client-Server？各舉一個應用實例。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "P2P（peer-to-peer）中各節點可同時扮演資源提供者與使用者，資源與控制較分散；例：BitTorrent 節點彼此交換檔案區塊。Client-Server 中伺服器集中提供資料或服務，客戶端送出請求並顯示結果；例：瀏覽器向 Web server 取得網頁，或圖書館 OPAC 向中央資料庫伺服器查詢。P2P 擴充與容錯可較分散但管理、信任與一致性較難；Client-Server 易集中管理與安全控管，但伺服器可能成為瓶頸或單點故障。",
          "explanation": "不要只說『有沒有伺服器』；P2P 系統仍可能有追蹤／索引伺服器，關鍵是資料與服務角色是否集中。",
          "keyPoints": [
            "對等節點",
            "去中心化",
            "集中服務",
            "請求/回應",
            "實例"
          ],
          "topic": "網路架構",
          "points": 5,
          "examYear": 99,
          "originalNumber": "6",
          "originalType": "essay",
          "originalQuestion": "何謂 P2P？何謂 Client-Server？各舉一個應用實例。",
          "referenceAnswer": "P2P（peer-to-peer）中各節點可同時扮演資源提供者與使用者，資源與控制較分散；例：BitTorrent 節點彼此交換檔案區塊。Client-Server 中伺服器集中提供資料或服務，客戶端送出請求並顯示結果；例：瀏覽器向 Web server 取得網頁，或圖書館 OPAC 向中央資料庫伺服器查詢。P2P 擴充與容錯可較分散但管理、信任與一致性較難；Client-Server 易集中管理與安全控管，但伺服器可能成為瓶頸或單點故障。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "不要只說『有沒有伺服器』；P2P 系統仍可能有追蹤／索引伺服器，關鍵是資料與服務角色是否集中。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "對等節點",
            "去中心化",
            "集中服務",
            "請求/回應",
            "實例"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a5a23b7d7eddc7d6774c759961513b95d661c3fe3394e5577b8fbb54604c3219"
          }
        },
        {
          "id": "99-7",
          "number": "7",
          "type": "calculation",
          "prompt": "依序將 12, 5, 88, 128, 17, 10, 33, 45, 27, 14, 64, 129 插入雜湊表：(一) 7 格、h(k)=k mod 7、以 chaining 解碰撞；(二) 13 格、h(k)=k mod 13、以 linear probing 解碰撞。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "(一) 以插入順序列鏈：0:[14]；1:[64]；2:[128]；3:[17,10,45,129]；4:[88]；5:[12,5,33]；6:[27]。（若採鏈首插入，鏈內次序反向亦正確。）\n(二) 最終 13 格：0=10，1=27，2=14，3=64，4=17，5=5，6=45，7=33，8=129，9=空，10=88，11=128，12=12。例：64 原雜湊至 12，但 12,0,1,2 皆占用，故放 3；129 由 12 往後探測至 8。",
          "explanation": "Linear probing 每次碰撞後以 (h(k)+i) mod m 往下一格，跨過尾端後回到 0。",
          "keyPoints": [
            "Separate chaining",
            "Linear probing",
            "k mod 7",
            "k mod 13",
            "回繞"
          ],
          "topic": "資料結構與雜湊",
          "points": 10,
          "examYear": 99,
          "originalNumber": "7",
          "originalType": "calculation",
          "originalQuestion": "依序將 12, 5, 88, 128, 17, 10, 33, 45, 27, 14, 64, 129 插入雜湊表：(一) 7 格、h(k)=k mod 7、以 chaining 解碰撞；(二) 13 格、h(k)=k mod 13、以 linear probing 解碰撞。",
          "referenceAnswer": "(一) 以插入順序列鏈：0:[14]；1:[64]；2:[128]；3:[17,10,45,129]；4:[88]；5:[12,5,33]；6:[27]。（若採鏈首插入，鏈內次序反向亦正確。）\n(二) 最終 13 格：0=10，1=27，2=14，3=64，4=17，5=5，6=45，7=33，8=129，9=空，10=88，11=128，12=12。例：64 原雜湊至 12，但 12,0,1,2 皆占用，故放 3；129 由 12 往後探測至 8。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Linear probing 每次碰撞後以 (h(k)+i) mod m 往下一格，跨過尾端後回到 0。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Separate chaining",
            "Linear probing",
            "k mod 7",
            "k mod 13",
            "回繞"
          ],
          "subject": "資料結構與演算法",
          "subjectId": "data-structures-algorithms",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "程式設計基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "85ad934834c866b26c414d39e46c556b3b200def589ed559bfb5b29ec5d25c46"
          }
        },
        {
          "id": "99-8",
          "number": "8",
          "type": "essay",
          "prompt": "題圖由四個 NAND gate 組成。其兩個輸入為 A、B，電路計算何種布林運算？為什麼？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "計算 XOR（互斥或）。令 P=NAND(A,B)，Q=NAND(A,P)，R=NAND(B,P)，輸出 Y=NAND(Q,R)。化簡得 Y=A⊕B：A、B 相異時為 1，相同時為 0。真值表為 00→0、01→1、10→1、11→0。",
          "explanation": "這是經典四 NAND XOR 實作；最好以中間節點命名或真值表證明，不只寫答案。",
          "keyPoints": [
            "XOR",
            "四個 NAND",
            "輸入相異輸出1",
            "真值表"
          ],
          "topic": "數位邏輯",
          "points": 5,
          "examYear": 99,
          "originalNumber": "8",
          "originalType": "essay",
          "originalQuestion": "題圖由四個 NAND gate 組成。其兩個輸入為 A、B，電路計算何種布林運算？為什麼？",
          "referenceAnswer": "計算 XOR（互斥或）。令 P=NAND(A,B)，Q=NAND(A,P)，R=NAND(B,P)，輸出 Y=NAND(Q,R)。化簡得 Y=A⊕B：A、B 相異時為 1，相同時為 0。真值表為 00→0、01→1、10→1、11→0。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "這是經典四 NAND XOR 實作；最好以中間節點命名或真值表證明，不只寫答案。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "XOR",
            "四個 NAND",
            "輸入相異輸出1",
            "真值表"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "0368a42d4921a9213d88491b9429180cf6375c94fe2098516938a26f3e6ba311"
          }
        },
        {
          "id": "99-9",
          "number": "9",
          "type": "calculation",
          "prompt": "Procedure MysteryWrite(Last, Current)：若 Current<50，先印 Current，令 Temp=Current+Last，再以 (Current,Temp) 遞迴。輸入 3 與 2 時印出何序列？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "2, 5, 7, 12, 19, 31。下一項為 50，不符合 Current<50，所以不印。",
          "explanation": "每次參數更新為前一個 Current 與兩數之和，形成以 3、2 為起點的類 Fibonacci 序列；注意第一個被印的是 Current=2。",
          "keyPoints": [
            "遞迴追蹤",
            "2,5,7,12,19,31",
            "50不印"
          ],
          "topic": "程式邏輯與遞迴",
          "points": 5,
          "examYear": 99,
          "originalNumber": "9",
          "originalType": "calculation",
          "originalQuestion": "Procedure MysteryWrite(Last, Current)：若 Current<50，先印 Current，令 Temp=Current+Last，再以 (Current,Temp) 遞迴。輸入 3 與 2 時印出何序列？",
          "referenceAnswer": "2, 5, 7, 12, 19, 31。下一項為 50，不符合 Current<50，所以不印。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "每次參數更新為前一個 Current 與兩數之和，形成以 3、2 為起點的類 Fibonacci 序列；注意第一個被印的是 Current=2。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "遞迴追蹤",
            "2,5,7,12,19,31",
            "50不印"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "intermediate",
            "score": 3,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "3f349484c812a9f5dee5c143c354a4866afa7f5e95e1cf27e0fac6211acca7ba"
          }
        },
        {
          "id": "99-10",
          "number": "10",
          "type": "essay",
          "prompt": "單一關係 Name-Department-Telephone Number 與分解後的 Name-Department、Department-Telephone Number 兩關係，所能提供的資訊有何差異？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "單一關係保留『某一人對應到哪一支電話』：Jones→555-2222、Smith→555-3333。分解後只知道兩人都在 Sales，也知道 Sales 有兩支電話，卻不知道哪支屬於哪個人；若以 Department 自然連接，會產生 Jones/Smith 各配兩支電話的四筆組合，其中兩筆是虛假（spurious）tuple。這是有損分解：共同屬性 Department 不能唯一決定任一分表中的其餘屬性。若要無損，應保留 Name-Telephone 的關聯或使用能保證 lossless join 的鍵。",
          "explanation": "分解能減少重複，但必須同時檢查無損連接與相依性保存；不能只看到欄位都還在就認為資訊沒有流失。",
          "keyPoints": [
            "有損分解",
            "無法判定個人電話",
            "spurious tuples",
            "lossless join"
          ],
          "topic": "資料庫正規化",
          "points": 5,
          "examYear": 99,
          "originalNumber": "10",
          "originalType": "essay",
          "originalQuestion": "單一關係 Name-Department-Telephone Number 與分解後的 Name-Department、Department-Telephone Number 兩關係，所能提供的資訊有何差異？",
          "referenceAnswer": "單一關係保留『某一人對應到哪一支電話』：Jones→555-2222、Smith→555-3333。分解後只知道兩人都在 Sales，也知道 Sales 有兩支電話，卻不知道哪支屬於哪個人；若以 Department 自然連接，會產生 Jones/Smith 各配兩支電話的四筆組合，其中兩筆是虛假（spurious）tuple。這是有損分解：共同屬性 Department 不能唯一決定任一分表中的其餘屬性。若要無損，應保留 Name-Telephone 的關聯或使用能保證 lossless join 的鍵。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "分解能減少重複，但必須同時檢查無損連接與相依性保存；不能只看到欄位都還在就認為資訊沒有流失。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "有損分解",
            "無法判定個人電話",
            "spurious tuples",
            "lossless join"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "99g-is-002.pdf",
            "localPath": "sources/pdfs/99_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "0cad99d97b04236138113a6f920ef20760d205ddfd2b0f4cdae72572851d7e27"
          }
        }
      ]
    },
    {
      "year": 98,
      "title": "98 學年度臺師大圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "98-1",
          "number": "選擇 1",
          "type": "single",
          "prompt": "A ______ is a legal agreement that permits users to install software on multiple computers, usually at a volume discount.",
          "options": [
            {
              "key": "A",
              "text": "network license"
            },
            {
              "key": "B",
              "text": "server license"
            },
            {
              "key": "C",
              "text": "peer license"
            },
            {
              "key": "D",
              "text": "site license"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D. site license（場所授權／大量授權）。",
          "explanation": "Site license 允許一個機構或特定場所依契約在多台電腦安裝，常搭配大量折扣。",
          "keyPoints": [
            "site license",
            "多台安裝",
            "大量授權"
          ],
          "topic": "軟體授權",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 1",
          "originalType": "single",
          "originalQuestion": "A ______ is a legal agreement that permits users to install software on multiple computers, usually at a volume discount.",
          "referenceAnswer": "D. site license（場所授權／大量授權）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Site license 允許一個機構或特定場所依契約在多台電腦安裝，常搭配大量折扣。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "site license",
            "多台安裝",
            "大量授權"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "dd1a03a53f4db35032fdc4233270bdae747de8df24e9ff10653ba41ac11d5b76"
          }
        },
        {
          "id": "98-2",
          "number": "選擇 2",
          "type": "single",
          "prompt": "The design of computers, devices, and media in a network, categorized as client/server or peer-to-peer, is called the ______.",
          "options": [
            {
              "key": "A",
              "text": "network topology"
            },
            {
              "key": "B",
              "text": "network architecture"
            },
            {
              "key": "C",
              "text": "network standard"
            },
            {
              "key": "D",
              "text": "network protocol"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B. network architecture。",
          "explanation": "Client/server 與 peer-to-peer 是服務角色與資源配置的網路架構；topology 則描述節點與連線的形狀。",
          "keyPoints": [
            "network architecture",
            "client/server",
            "peer-to-peer"
          ],
          "topic": "網路架構",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 2",
          "originalType": "single",
          "originalQuestion": "The design of computers, devices, and media in a network, categorized as client/server or peer-to-peer, is called the ______.",
          "referenceAnswer": "B. network architecture。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Client/server 與 peer-to-peer 是服務角色與資源配置的網路架構；topology 則描述節點與連線的形狀。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "network architecture",
            "client/server",
            "peer-to-peer"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "884e8716281bd1d483150f0e06134eaf4681e4c4d9affd8659c2b5247219a36e"
          }
        },
        {
          "id": "98-3",
          "number": "選擇 3",
          "type": "single",
          "prompt": "The risk to a bus network is that ______.",
          "options": [
            {
              "key": "A",
              "text": "devices attached or detached at any point on the bus disrupt the rest of the network"
            },
            {
              "key": "B",
              "text": "the failure of one device usually affects the rest of the network"
            },
            {
              "key": "C",
              "text": "the bus itself might become inoperable"
            },
            {
              "key": "D",
              "text": "all of the above"
            }
          ],
          "correctOptionKeys": [
            "C"
          ],
          "modelAnswer": "C. the bus itself might become inoperable。",
          "explanation": "匯流排的共同主幹線或終端器一旦故障，整個網段可能失效；一般單一工作站故障不必然影響其餘節點，所以 B 與 D 不成立。",
          "keyPoints": [
            "共同主幹",
            "單點故障",
            "bus topology"
          ],
          "topic": "網路拓樸",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 3",
          "originalType": "single",
          "originalQuestion": "The risk to a bus network is that ______.",
          "referenceAnswer": "C. the bus itself might become inoperable。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "匯流排的共同主幹線或終端器一旦故障，整個網段可能失效；一般單一工作站故障不必然影響其餘節點，所以 B 與 D 不成立。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "共同主幹",
            "單點故障",
            "bus topology"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "826e909431032c0a1d188f7082d4823bb170a3424aae48c647bf262f0ec7af87"
          }
        },
        {
          "id": "98-4",
          "number": "選擇 4",
          "type": "single",
          "prompt": "With virtual memory, when an operating system spends much of its time paging instead of executing application software, it is said to be ______.",
          "options": [
            {
              "key": "A",
              "text": "zipping"
            },
            {
              "key": "B",
              "text": "compressing"
            },
            {
              "key": "C",
              "text": "restoring"
            },
            {
              "key": "D",
              "text": "thrashing"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D. thrashing（系統抖動／顛簸）。",
          "explanation": "工作集合超過可用實體記憶體時，頁面不斷換入換出，I/O 吃掉大部分時間而有效運算量下降。",
          "keyPoints": [
            "thrashing",
            "page fault",
            "頻繁換頁"
          ],
          "topic": "作業系統",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 4",
          "originalType": "single",
          "originalQuestion": "With virtual memory, when an operating system spends much of its time paging instead of executing application software, it is said to be ______.",
          "referenceAnswer": "D. thrashing（系統抖動／顛簸）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "工作集合超過可用實體記憶體時，頁面不斷換入換出，I/O 吃掉大部分時間而有效運算量下降。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "thrashing",
            "page fault",
            "頻繁換頁"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "32e00f7609dea1098bfdf6924edb2730c4dbacaa63dcc24f7feab44e1cb22bc8"
          }
        },
        {
          "id": "98-5",
          "number": "選擇 5",
          "type": "single",
          "prompt": "______ a disk, or reorganizing it so files are stored in contiguous sectors, speeds up disk access.",
          "options": [
            {
              "key": "A",
              "text": "Formatting"
            },
            {
              "key": "B",
              "text": "Defragmenting"
            },
            {
              "key": "C",
              "text": "Spooling"
            },
            {
              "key": "D",
              "text": "Compressing"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B. Defragmenting（磁碟重組）。",
          "explanation": "磁碟重組把傳統硬碟上的檔案區塊盡量排成連續區段以減少磁頭移動；對 SSD 不應沿用此效能邏輯。",
          "keyPoints": [
            "defragmentation",
            "連續磁區",
            "減少 seek"
          ],
          "topic": "儲存裝置",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 5",
          "originalType": "single",
          "originalQuestion": "______ a disk, or reorganizing it so files are stored in contiguous sectors, speeds up disk access.",
          "referenceAnswer": "B. Defragmenting（磁碟重組）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "磁碟重組把傳統硬碟上的檔案區塊盡量排成連續區段以減少磁頭移動；對 SSD 不應沿用此效能邏輯。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "defragmentation",
            "連續磁區",
            "減少 seek"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "787181cc606b8cef19179e96a1a1a2d5b0e18e4a1927c98d1e2fd90a567b2075"
          }
        },
        {
          "id": "98-6",
          "number": "選擇 6",
          "type": "single",
          "prompt": "Two categories of software are ______.",
          "options": [
            {
              "key": "A",
              "text": "operating system and system software"
            },
            {
              "key": "B",
              "text": "system software and utility programs"
            },
            {
              "key": "C",
              "text": "utility programs and operating systems"
            },
            {
              "key": "D",
              "text": "system software and application software"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D. system software and application software。",
          "explanation": "作業系統與公用程式都屬 system software；另一大類是直接協助使用者工作的 application software。",
          "keyPoints": [
            "system software",
            "application software"
          ],
          "topic": "軟體概論",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 6",
          "originalType": "single",
          "originalQuestion": "Two categories of software are ______.",
          "referenceAnswer": "D. system software and application software。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "作業系統與公用程式都屬 system software；另一大類是直接協助使用者工作的 application software。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "system software",
            "application software"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f43a1b444cd3e2e42d74f72b11c3749173aafaf7e2c24c31a84bdecdc06b712e"
          }
        },
        {
          "id": "98-7",
          "number": "選擇 7",
          "type": "single",
          "prompt": "______ comprise an information system.",
          "options": [
            {
              "key": "A",
              "text": "Hardware and software"
            },
            {
              "key": "B",
              "text": "Data and people"
            },
            {
              "key": "C",
              "text": "Procedures"
            },
            {
              "key": "D",
              "text": "All of the above"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D. All of the above。",
          "explanation": "資訊系統不只電腦：硬體、軟體、資料、人員與程序必須共同運作。",
          "keyPoints": [
            "硬體",
            "軟體",
            "資料",
            "人員",
            "程序"
          ],
          "topic": "資訊系統",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 7",
          "originalType": "single",
          "originalQuestion": "______ comprise an information system.",
          "referenceAnswer": "D. All of the above。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "資訊系統不只電腦：硬體、軟體、資料、人員與程序必須共同運作。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "硬體",
            "軟體",
            "資料",
            "人員",
            "程序"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f37f80836041c3e358a971164c48df4112c9c63147050b4b09cb6332e8e39f5e"
          }
        },
        {
          "id": "98-8",
          "number": "選擇 8",
          "type": "single",
          "prompt": "______ is a communications technology used by some outgoing mail servers.",
          "options": [
            {
              "key": "A",
              "text": "SMTP (simple mail transfer protocol)"
            },
            {
              "key": "B",
              "text": "ARPA (advanced rural postal addresses)"
            },
            {
              "key": "C",
              "text": "POP (post office protocol)"
            },
            {
              "key": "D",
              "text": "HTML (hypertext mail link)"
            }
          ],
          "correctOptionKeys": [
            "A"
          ],
          "modelAnswer": "A. SMTP。",
          "explanation": "SMTP 用於寄信與郵件伺服器之間轉送；POP3/IMAP 主要用於收信。",
          "keyPoints": [
            "SMTP",
            "寄件",
            "郵件轉送"
          ],
          "topic": "網路應用協定",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 8",
          "originalType": "single",
          "originalQuestion": "______ is a communications technology used by some outgoing mail servers.",
          "referenceAnswer": "A. SMTP。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "SMTP 用於寄信與郵件伺服器之間轉送；POP3/IMAP 主要用於收信。",
          "incorrectOptionReasons": [
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "SMTP",
            "寄件",
            "郵件轉送"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "a5a9349d6ecb684834ae293fdfdb78fcd768068234ccedba7a871b1c47fb424a"
          }
        },
        {
          "id": "98-9",
          "number": "選擇 9",
          "type": "single",
          "prompt": "______ is the most common type of volatile memory.",
          "options": [
            {
              "key": "A",
              "text": "ROM"
            },
            {
              "key": "B",
              "text": "Flash memory"
            },
            {
              "key": "C",
              "text": "CMOS"
            },
            {
              "key": "D",
              "text": "RAM"
            }
          ],
          "correctOptionKeys": [
            "D"
          ],
          "modelAnswer": "D. RAM。",
          "explanation": "揮發性記憶體斷電後資料消失；主記憶體通常是 DRAM。ROM 與 flash 為非揮發性。",
          "keyPoints": [
            "RAM",
            "揮發性",
            "斷電消失"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 9",
          "originalType": "single",
          "originalQuestion": "______ is the most common type of volatile memory.",
          "referenceAnswer": "D. RAM。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "揮發性記憶體斷電後資料消失；主記憶體通常是 DRAM。ROM 與 flash 為非揮發性。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "B",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "RAM",
            "揮發性",
            "斷電消失"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6da31e8f1302673fd055f4c3eeda14cc7f89477fd12d6a31fed04e1867eaa720"
          }
        },
        {
          "id": "98-10",
          "number": "選擇 10",
          "type": "single",
          "prompt": "In the machine cycle, the process of translating instructions into signals the computer can execute is called ______.",
          "options": [
            {
              "key": "A",
              "text": "fetching"
            },
            {
              "key": "B",
              "text": "decoding"
            },
            {
              "key": "C",
              "text": "executing"
            },
            {
              "key": "D",
              "text": "storing"
            }
          ],
          "correctOptionKeys": [
            "B"
          ],
          "modelAnswer": "B. decoding。",
          "explanation": "機器週期常寫 fetch→decode→execute→store；decode 由控制單元解讀 opcode 與運算元。",
          "keyPoints": [
            "decode",
            "控制單元",
            "機器週期"
          ],
          "topic": "計算機組織",
          "points": 3,
          "examYear": 98,
          "originalNumber": "選擇 10",
          "originalType": "single",
          "originalQuestion": "In the machine cycle, the process of translating instructions into signals the computer can execute is called ______.",
          "referenceAnswer": "B. decoding。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "機器週期常寫 fetch→decode→execute→store；decode 由控制單元解讀 opcode 與運算元。",
          "incorrectOptionReasons": [
            {
              "optionKey": "A",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "C",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "D",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "decode",
            "控制單元",
            "機器週期"
          ],
          "subject": "計算機組織",
          "subjectId": "computer-architecture",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "33860af8492f714914a4db912bb88ddc29bcab02d299e3a50dbafb39317284c3"
          }
        },
        {
          "id": "98-E1",
          "number": "問答 1",
          "type": "essay",
          "prompt": "資料檢索結果評估中，recall（求全率）與 precision（求準率）各有何意？兩者關係為何？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "令 A 為系統取回且相關的筆數、B 為取回但不相關、C 為相關但未取回。Recall=A/(A+C)，衡量相關資料被找回的完整程度；Precision=A/(A+B)，衡量取回結果中相關資料的純度。通常放寬查詢會增加取回量、提升 recall 卻可能降低 precision；收緊查詢常相反，但這不是不可突破的數學定律，改善排序、索引或查詢可同時提升兩者。可用 F1=2PR/(P+R) 綜合評估。",
          "explanation": "先畫 2×2 相關／不相關、取回／未取回表，再寫公式，幾乎不會把分母寫反。",
          "keyPoints": [
            "Recall=A/(A+C)",
            "Precision=A/(A+B)",
            "完整性",
            "準確性",
            "權衡"
          ],
          "topic": "資訊檢索",
          "points": 20,
          "examYear": 98,
          "originalNumber": "問答 1",
          "originalType": "essay",
          "originalQuestion": "資料檢索結果評估中，recall（求全率）與 precision（求準率）各有何意？兩者關係為何？",
          "referenceAnswer": "令 A 為系統取回且相關的筆數、B 為取回但不相關、C 為相關但未取回。Recall=A/(A+C)，衡量相關資料被找回的完整程度；Precision=A/(A+B)，衡量取回結果中相關資料的純度。通常放寬查詢會增加取回量、提升 recall 卻可能降低 precision；收緊查詢常相反，但這不是不可突破的數學定律，改善排序、索引或查詢可同時提升兩者。可用 F1=2PR/(P+R) 綜合評估。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "先畫 2×2 相關／不相關、取回／未取回表，再寫公式，幾乎不會把分母寫反。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "Recall=A/(A+C)",
            "Precision=A/(A+B)",
            "完整性",
            "準確性",
            "權衡"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "0b7a58e2719823028793b9950fe733d73d80838f7c361b4defbb78c326c475b4"
          }
        },
        {
          "id": "98-E2",
          "number": "問答 2",
          "type": "essay",
          "prompt": "資料庫分析常用 ER Model 與 OO Model，試舉例並以繪圖方式說明兩者差異。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "例：圖書館借閱。ER 模型以資料與關係為中心：READER(ReaderID,Name) —< LOAN(LoanDate,DueDate) >— COPY(CopyID,Status)，實體、屬性、關係與基數清楚，通常轉成資料表與外鍵。OO 模型把狀態與行為封裝在物件：Reader 物件含 loans 與 borrow()/return()；BookCopy 含 status 與 checkout()；Loan 物件連結兩者。OO 還支援類別、繼承（例如 Person→Student/Faculty）、多型與物件識別。\n簡圖：ER：[READER] 1—N [LOAN] N—1 [COPY]；OO：Reader{attributes;borrow()} ↔ Loan ↔ BookCopy{status;checkout()}。\n差異：ER 著重持久資料結構與集合式關係，行為多由程式處理；OO 同時建模資料與方法，能表現複雜物件與繼承，但與關聯式資料庫對映可能產生 object-relational impedance mismatch。",
          "explanation": "題目要『舉例＋圖』，只背定義會失分；用同一案例對照資料中心與物件封裝最清楚。",
          "keyPoints": [
            "實體/關係/基數",
            "物件/方法",
            "封裝",
            "繼承",
            "同一案例圖示"
          ],
          "topic": "資料庫建模",
          "points": 20,
          "examYear": 98,
          "originalNumber": "問答 2",
          "originalType": "essay",
          "originalQuestion": "資料庫分析常用 ER Model 與 OO Model，試舉例並以繪圖方式說明兩者差異。",
          "referenceAnswer": "例：圖書館借閱。ER 模型以資料與關係為中心：READER(ReaderID,Name) —< LOAN(LoanDate,DueDate) >— COPY(CopyID,Status)，實體、屬性、關係與基數清楚，通常轉成資料表與外鍵。OO 模型把狀態與行為封裝在物件：Reader 物件含 loans 與 borrow()/return()；BookCopy 含 status 與 checkout()；Loan 物件連結兩者。OO 還支援類別、繼承（例如 Person→Student/Faculty）、多型與物件識別。\n簡圖：ER：[READER] 1—N [LOAN] N—1 [COPY]；OO：Reader{attributes;borrow()} ↔ Loan ↔ BookCopy{status;checkout()}。\n差異：ER 著重持久資料結構與集合式關係，行為多由程式處理；OO 同時建模資料與方法，能表現複雜物件與繼承，但與關聯式資料庫對映可能產生 object-relational impedance mismatch。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "題目要『舉例＋圖』，只背定義會失分；用同一案例對照資料中心與物件封裝最清楚。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "實體/關係/基數",
            "物件/方法",
            "封裝",
            "繼承",
            "同一案例圖示"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "fd8b52c46fc9454826a3a3dece0eb6660de0161f367afa910445798a8170e25b"
          }
        },
        {
          "id": "98-E3",
          "number": "問答 3",
          "type": "essay",
          "prompt": "何謂螺旋模型之系統開發生命週期？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "螺旋模型是風險驅動、反覆漸進的開發模型。每一圈通常包含：(1) 決定本輪目標、替代方案與限制；(2) 識別、分析並降低風險，必要時先做 prototype；(3) 開發並驗證本輪產品；(4) 與利害關係人評估並規劃下一輪。每圈交付更完整版本，半徑可代表累積成本、角度代表進度。優點是早期處理高風險、可吸收需求變化；缺點是管理複雜、需要風險分析能力，對小型低風險專案可能成本過高。",
          "explanation": "關鍵不是只有『反覆』，而是每一圈由風險分析決定原型、實作與下一步。",
          "keyPoints": [
            "風險驅動",
            "迭代",
            "目標與限制",
            "風險分析",
            "原型",
            "評估規劃"
          ],
          "topic": "系統分析與設計",
          "points": 10,
          "examYear": 98,
          "originalNumber": "問答 3",
          "originalType": "essay",
          "originalQuestion": "何謂螺旋模型之系統開發生命週期？",
          "referenceAnswer": "螺旋模型是風險驅動、反覆漸進的開發模型。每一圈通常包含：(1) 決定本輪目標、替代方案與限制；(2) 識別、分析並降低風險，必要時先做 prototype；(3) 開發並驗證本輪產品；(4) 與利害關係人評估並規劃下一輪。每圈交付更完整版本，半徑可代表累積成本、角度代表進度。優點是早期處理高風險、可吸收需求變化；缺點是管理複雜、需要風險分析能力，對小型低風險專案可能成本過高。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "關鍵不是只有『反覆』，而是每一圈由風險分析決定原型、實作與下一步。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "風險驅動",
            "迭代",
            "目標與限制",
            "風險分析",
            "原型",
            "評估規劃"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c2f19fd9af036f277cf54b62b1ee4c2c0de2f8adcba4898c8fc3550bbf920540"
          }
        },
        {
          "id": "98-E4",
          "number": "問答 4",
          "type": "calculation",
          "prompt": "依題目工作清單建立 PERT/CPM 圖：1訪談(2, pred 0)、2審核表單(1, pred 0)、3確認欄位(3, pred 1,2)、4建立初始原型(2, pred 3)、5開發測試資料(4, pred 3)、6開發錯誤資料(2, pred 5)、7測試原型(3, pred 4,6)、8最後調整(3, pred 7)。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "網路關係：Start→1(2)、2(1)；{1,2}→3(3)；3→4(2)、5(4)；5→6(2)；{4,6}→7(3)；7→8(3)→Finish。最早時程：1=0–2、2=0–1、3=2–5、4=5–7、5=5–9、6=9–11、7=11–14、8=14–17。專案最短工期 17；要徑為 0→1→3→5→6→7→8。活動 2 有 1 單位浮時，活動 4 有 4 單位浮時。",
          "explanation": "合流節點的最早開始取所有前置工作的最大完成時間；要徑總浮時為 0。",
          "keyPoints": [
            "PERT/CPM",
            "前置關係",
            "最早開始/完成",
            "要徑",
            "工期17"
          ],
          "topic": "專案管理",
          "points": 20,
          "examYear": 98,
          "originalNumber": "問答 4",
          "originalType": "calculation",
          "originalQuestion": "依題目工作清單建立 PERT/CPM 圖：1訪談(2, pred 0)、2審核表單(1, pred 0)、3確認欄位(3, pred 1,2)、4建立初始原型(2, pred 3)、5開發測試資料(4, pred 3)、6開發錯誤資料(2, pred 5)、7測試原型(3, pred 4,6)、8最後調整(3, pred 7)。",
          "referenceAnswer": "網路關係：Start→1(2)、2(1)；{1,2}→3(3)；3→4(2)、5(4)；5→6(2)；{4,6}→7(3)；7→8(3)→Finish。最早時程：1=0–2、2=0–1、3=2–5、4=5–7、5=5–9、6=9–11、7=11–14、8=14–17。專案最短工期 17；要徑為 0→1→3→5→6→7→8。活動 2 有 1 單位浮時，活動 4 有 4 單位浮時。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "合流節點的最早開始取所有前置工作的最大完成時間；要徑總浮時為 0。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "PERT/CPM",
            "前置關係",
            "最早開始/完成",
            "要徑",
            "工期17"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "long_prompt:+1",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "983044.pdf",
            "localPath": "sources/pdfs/98_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "66697af7b96eaf249649880d1b5c10079a9c77739c2fc1913ef83c596640e87f"
          }
        }
      ]
    },
    {
      "year": 97,
      "title": "97 學年度臺師大圖書資訊學研究所電子計算機概論",
      "sourcePath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
      "questions": [
        {
          "id": "97-1",
          "number": "選擇 1",
          "type": "single",
          "prompt": "Which virus is a malicious program that appears to be friendly?",
          "options": [
            {
              "key": "1",
              "text": "Bomb"
            },
            {
              "key": "2",
              "text": "Trojan Horse"
            },
            {
              "key": "3",
              "text": "Joke Program"
            },
            {
              "key": "4",
              "text": "Polymorphic Virus"
            },
            {
              "key": "5",
              "text": "None of the above"
            }
          ],
          "correctOptionKeys": [
            "2"
          ],
          "modelAnswer": "(2) Trojan Horse（木馬程式）。",
          "explanation": "木馬偽裝成有用或無害程式，引誘使用者執行後進行未授權行為；它不以自我複製作為必要特徵。",
          "keyPoints": [
            "Trojan Horse",
            "偽裝",
            "未授權行為"
          ],
          "topic": "資訊安全",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 1",
          "originalType": "single",
          "originalQuestion": "Which virus is a malicious program that appears to be friendly?",
          "referenceAnswer": "(2) Trojan Horse（木馬程式）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "木馬偽裝成有用或無害程式，引誘使用者執行後進行未授權行為；它不以自我複製作為必要特徵。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "5",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Trojan Horse",
            "偽裝",
            "未授權行為"
          ],
          "subject": "資訊安全",
          "subjectId": "information-security",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "c481d5f44a256b987d9f3322df352458533721e1982de0cc1d26ec40ecad23f8"
          }
        },
        {
          "id": "97-2",
          "number": "選擇 2",
          "type": "single",
          "prompt": "Which is not a control structure for structured programming?",
          "options": [
            {
              "key": "1",
              "text": "Sequence structure"
            },
            {
              "key": "2",
              "text": "Selection structure"
            },
            {
              "key": "3",
              "text": "Goto structure"
            },
            {
              "key": "4",
              "text": "Repetition structure"
            },
            {
              "key": "5",
              "text": "None of the above"
            }
          ],
          "correctOptionKeys": [
            "3"
          ],
          "modelAnswer": "(3) Goto structure。",
          "explanation": "結構化程式的三個基本控制結構是 sequence、selection、repetition；任意 goto 易形成難追蹤的控制流程。",
          "keyPoints": [
            "sequence",
            "selection",
            "repetition",
            "goto不是基本結構"
          ],
          "topic": "程式設計",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 2",
          "originalType": "single",
          "originalQuestion": "Which is not a control structure for structured programming?",
          "referenceAnswer": "(3) Goto structure。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "結構化程式的三個基本控制結構是 sequence、selection、repetition；任意 goto 易形成難追蹤的控制流程。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "2",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "5",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "sequence",
            "selection",
            "repetition",
            "goto不是基本結構"
          ],
          "subject": "程式設計",
          "subjectId": "programming",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "e4ccd50ec509d299f13c06fcd7a9addb28b79ebca434595ee0270fbd66f8f56d"
          }
        },
        {
          "id": "97-3",
          "number": "選擇 3",
          "type": "single",
          "prompt": "Which network device is used to connect local area networks of different protocols?",
          "options": [
            {
              "key": "1",
              "text": "Router"
            },
            {
              "key": "2",
              "text": "Gateway"
            },
            {
              "key": "3",
              "text": "Modem"
            },
            {
              "key": "4",
              "text": "Hub"
            },
            {
              "key": "5",
              "text": "Repeater"
            }
          ],
          "correctOptionKeys": [
            "2"
          ],
          "modelAnswer": "(2) Gateway（閘道器）。",
          "explanation": "Gateway 可做不同協定族或應用格式的轉換；router 主要依網路層位址在可路由網路間轉送封包。",
          "keyPoints": [
            "Gateway",
            "協定轉換"
          ],
          "topic": "電腦網路",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 3",
          "originalType": "single",
          "originalQuestion": "Which network device is used to connect local area networks of different protocols?",
          "referenceAnswer": "(2) Gateway（閘道器）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Gateway 可做不同協定族或應用格式的轉換；router 主要依網路層位址在可路由網路間轉送封包。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "5",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Gateway",
            "協定轉換"
          ],
          "subject": "電腦網路",
          "subjectId": "networks",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "6b5fc6cf0ca8c41dc7de6fc67eead58c2482cd9cc8b8be0ac85ab77876be45a0"
          }
        },
        {
          "id": "97-4",
          "number": "選擇 4",
          "type": "single",
          "prompt": "Which is the top level data flow diagram to identify the major process?",
          "options": [
            {
              "key": "1",
              "text": "Entity/Relationship diagram"
            },
            {
              "key": "2",
              "text": "Context diagram"
            },
            {
              "key": "3",
              "text": "Process control diagram"
            },
            {
              "key": "4",
              "text": "Structure chart"
            },
            {
              "key": "5",
              "text": "None of the above"
            }
          ],
          "correctOptionKeys": [
            "2"
          ],
          "modelAnswer": "(2) Context diagram（環境圖／脈絡圖）。",
          "explanation": "Context diagram 把整個系統畫成單一最高層處理程序，呈現外部實體與進出資料流。",
          "keyPoints": [
            "Context diagram",
            "最高層 DFD",
            "外部實體"
          ],
          "topic": "系統分析",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 4",
          "originalType": "single",
          "originalQuestion": "Which is the top level data flow diagram to identify the major process?",
          "referenceAnswer": "(2) Context diagram（環境圖／脈絡圖）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Context diagram 把整個系統畫成單一最高層處理程序，呈現外部實體與進出資料流。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "5",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Context diagram",
            "最高層 DFD",
            "外部實體"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f1fb5d70210e5b3098016295f151cbbc14d574379f8791969dc7cb4df8e09afe"
          }
        },
        {
          "id": "97-5",
          "number": "選擇 5",
          "type": "single",
          "prompt": "______ comprise an information system.",
          "options": [
            {
              "key": "1",
              "text": "Hardware and software"
            },
            {
              "key": "2",
              "text": "Data and people"
            },
            {
              "key": "3",
              "text": "Procedures"
            },
            {
              "key": "4",
              "text": "All of the above"
            }
          ],
          "correctOptionKeys": [
            "4"
          ],
          "modelAnswer": "(4) All of the above。",
          "explanation": "資訊系統包含硬體、軟體、資料、人員與程序。",
          "keyPoints": [
            "資訊系統五要素"
          ],
          "topic": "資訊系統",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 5",
          "originalType": "single",
          "originalQuestion": "______ comprise an information system.",
          "referenceAnswer": "(4) All of the above。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "資訊系統包含硬體、軟體、資料、人員與程序。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "2",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "資訊系統五要素"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "f37f80836041c3e358a971164c48df4112c9c63147050b4b09cb6332e8e39f5e"
          }
        },
        {
          "id": "97-6",
          "number": "選擇 6",
          "type": "single",
          "prompt": "Microsoft SQL Server is a ?",
          "options": [
            {
              "key": "1",
              "text": "Database system"
            },
            {
              "key": "2",
              "text": "Database management system"
            },
            {
              "key": "3",
              "text": "Database administrator"
            },
            {
              "key": "4",
              "text": "Relational database"
            },
            {
              "key": "5",
              "text": "all of the above"
            }
          ],
          "correctOptionKeys": [
            "2"
          ],
          "modelAnswer": "(2) Database management system（更精確地說是關聯式 DBMS）。",
          "explanation": "Database 是被管理的資料集合；DBMS 是建立、查詢、更新、控制資料的軟體。SQL Server 是軟體產品，不是 DBA 人員。",
          "keyPoints": [
            "SQL Server",
            "DBMS",
            "RDBMS"
          ],
          "topic": "資料庫",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 6",
          "originalType": "single",
          "originalQuestion": "Microsoft SQL Server is a ?",
          "referenceAnswer": "(2) Database management system（更精確地說是關聯式 DBMS）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Database 是被管理的資料集合；DBMS 是建立、查詢、更新、控制資料的軟體。SQL Server 是軟體產品，不是 DBA 人員。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "5",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "SQL Server",
            "DBMS",
            "RDBMS"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b0bafa1174dc683c76d6e68d1eb88fcb2cfe81496b3ef106fcef128991b01548"
          }
        },
        {
          "id": "97-7",
          "number": "選擇 7",
          "type": "single",
          "prompt": "A computer's ______ determine(s) the category it best fits.",
          "options": [
            {
              "key": "1",
              "text": "size and speed"
            },
            {
              "key": "2",
              "text": "processing power"
            },
            {
              "key": "3",
              "text": "price"
            },
            {
              "key": "4",
              "text": "all of the above"
            }
          ],
          "correctOptionKeys": [
            "4"
          ],
          "modelAnswer": "(4) all of the above。",
          "explanation": "傳統電腦分類會綜合尺寸、速度／處理能力與價格，而非只看單一規格。",
          "keyPoints": [
            "size",
            "speed",
            "processing power",
            "price"
          ],
          "topic": "計算機概論",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 7",
          "originalType": "single",
          "originalQuestion": "A computer's ______ determine(s) the category it best fits.",
          "referenceAnswer": "(4) all of the above。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "傳統電腦分類會綜合尺寸、速度／處理能力與價格，而非只看單一規格。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "2",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "size",
            "speed",
            "processing power",
            "price"
          ],
          "subject": "計算機基礎",
          "subjectId": "computing-foundations",
          "difficulty": {
            "level": "basic",
            "score": 2,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "b349fc1c1d09f17894a13b3f4a8260c9099420e90e7e04e968b49a54dd35ed94"
          }
        },
        {
          "id": "97-8",
          "number": "選擇 8",
          "type": "single",
          "prompt": "When a user starts a program, the computer copies, or ______, the program from storage to memory.",
          "options": [
            {
              "key": "1",
              "text": "runs"
            },
            {
              "key": "2",
              "text": "installs"
            },
            {
              "key": "3",
              "text": "loads"
            },
            {
              "key": "4",
              "text": "executes"
            }
          ],
          "correctOptionKeys": [
            "3"
          ],
          "modelAnswer": "(3) loads。",
          "explanation": "Load 是由次級儲存載入主記憶體；install 則是把程式部署到系統中，兩者不同。",
          "keyPoints": [
            "load",
            "storage to memory"
          ],
          "topic": "作業系統",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 8",
          "originalType": "single",
          "originalQuestion": "When a user starts a program, the computer copies, or ______, the program from storage to memory.",
          "referenceAnswer": "(3) loads。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Load 是由次級儲存載入主記憶體；install 則是把程式部署到系統中，兩者不同。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "2",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "load",
            "storage to memory"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "d773884caac6f151284d08a3981976c3038ac3658c246c5a255e62396968516d"
          }
        },
        {
          "id": "97-9",
          "number": "選擇 9",
          "type": "single",
          "prompt": "As computers become more a part of everyday life, many people believe that ______ is/are vital to success.",
          "options": [
            {
              "key": "1",
              "text": "computer programming"
            },
            {
              "key": "2",
              "text": "computer literacy"
            },
            {
              "key": "3",
              "text": "computer ethics"
            },
            {
              "key": "4",
              "text": "all of the above"
            }
          ],
          "correctOptionKeys": [
            "2"
          ],
          "modelAnswer": "(2) computer literacy（電腦素養）。",
          "explanation": "題幹指所有人在日常生活中理解與有效使用電腦的能力，不代表人人都必須會程式設計。",
          "keyPoints": [
            "computer literacy",
            "電腦素養"
          ],
          "topic": "資訊素養",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 9",
          "originalType": "single",
          "originalQuestion": "As computers become more a part of everyday life, many people believe that ______ is/are vital to success.",
          "referenceAnswer": "(2) computer literacy（電腦素養）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "題幹指所有人在日常生活中理解與有效使用電腦的能力，不代表人人都必須會程式設計。",
          "incorrectOptionReasons": [
            {
              "optionKey": "1",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "computer literacy",
            "電腦素養"
          ],
          "subject": "資訊檢索與圖書資訊科技",
          "subjectId": "information-retrieval-library",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "26fd6e656c27f017394d2d107dabdc4b238b541dad212a8c1a3490ace6beea92"
          }
        },
        {
          "id": "97-10",
          "number": "選擇 10",
          "type": "single",
          "prompt": "______ is copyrighted software that is distributed at no cost for a trial period.",
          "options": [
            {
              "key": "1",
              "text": "Shareware"
            },
            {
              "key": "2",
              "text": "Open Source software"
            },
            {
              "key": "3",
              "text": "Packaged software"
            },
            {
              "key": "4",
              "text": "Public-domain software"
            }
          ],
          "correctOptionKeys": [
            "1"
          ],
          "modelAnswer": "(1) Shareware（共享軟體）。",
          "explanation": "Shareware 仍受著作權保護，常允許限時／限功能試用後付費；不是 public domain。",
          "keyPoints": [
            "Shareware",
            "試用期",
            "著作權"
          ],
          "topic": "軟體授權",
          "points": 5,
          "examYear": 97,
          "originalNumber": "選擇 10",
          "originalType": "single",
          "originalQuestion": "______ is copyrighted software that is distributed at no cost for a trial period.",
          "referenceAnswer": "(1) Shareware（共享軟體）。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "Shareware 仍受著作權保護，常允許限時／限功能試用後付費；不是 public domain。",
          "incorrectOptionReasons": [
            {
              "optionKey": "2",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "3",
              "status": "pending_review",
              "reason": null
            },
            {
              "optionKey": "4",
              "status": "pending_review",
              "reason": null
            }
          ],
          "coreConcepts": [
            "Shareware",
            "試用期",
            "著作權"
          ],
          "subject": "資訊系統與軟體工程",
          "subjectId": "information-systems-software",
          "difficulty": {
            "level": "beginner",
            "score": 1,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:single=1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "581f47da026aaca1a0a9bab462d1bf887e7b4a830af4a381110b9ce51114106f"
          }
        },
        {
          "id": "97-E1",
          "number": "問答 1",
          "type": "calculation",
          "prompt": "P1(到達0, CPU8, 優先4)、P2(2,5,1)、P3(3,9,3)、P4(5,4,3)。以 SRTF、Priority、Round Robin 計算平均回應時間與平均等待時間。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "先聲明假設：回應時間採『到達至首次取得 CPU』；Priority 數字小者高、可搶先、同優先 FCFS。\nSRTF Gantt：P1 0–2、P2 2–7、P4 7–11、P1 11–17、P3 17–26。首次回應=(0,0,14,2)，平均4；等待=(9,0,14,2)，平均6.25。\nPreemptive Priority：P1 0–2、P2 2–7、P3 7–16、P4 16–20、P1 20–26。首次回應=(0,0,4,11)，平均3.75；等待=(18,0,4,11)，平均8.25。\n原題沒有給 Round Robin 的 time quantum，因此 RR 無唯一數值答案。若示範採 q=1 且新到達工作先入佇列，首次回應=(0,0,1,2)，平均0.75；完成時間=(22,18,26,20)，等待=(14,11,14,11)，平均12.5。\n若課程把 response time 當 turnaround time，應另用 completion-arrival 計算；SRTF 平均12.75、上述 Priority 平均14.75。",
          "explanation": "這題的 RR 確實漏了 time quantum，Priority 也未寫搶先規則；考場應先列假設再算，不能裝作條件完整。等待時間=完成−到達−CPU burst。",
          "keyPoints": [
            "SRTF",
            "Priority",
            "Round Robin",
            "time quantum 缺漏",
            "先列假設",
            "waiting=turnaround-burst"
          ],
          "topic": "作業系統排程",
          "points": 20,
          "examYear": 97,
          "originalNumber": "問答 1",
          "originalType": "calculation",
          "originalQuestion": "P1(到達0, CPU8, 優先4)、P2(2,5,1)、P3(3,9,3)、P4(5,4,3)。以 SRTF、Priority、Round Robin 計算平均回應時間與平均等待時間。",
          "referenceAnswer": "先聲明假設：回應時間採『到達至首次取得 CPU』；Priority 數字小者高、可搶先、同優先 FCFS。\nSRTF Gantt：P1 0–2、P2 2–7、P4 7–11、P1 11–17、P3 17–26。首次回應=(0,0,14,2)，平均4；等待=(9,0,14,2)，平均6.25。\nPreemptive Priority：P1 0–2、P2 2–7、P3 7–16、P4 16–20、P1 20–26。首次回應=(0,0,4,11)，平均3.75；等待=(18,0,4,11)，平均8.25。\n原題沒有給 Round Robin 的 time quantum，因此 RR 無唯一數值答案。若示範採 q=1 且新到達工作先入佇列，首次回應=(0,0,1,2)，平均0.75；完成時間=(22,18,26,20)，等待=(14,11,14,11)，平均12.5。\n若課程把 response time 當 turnaround time，應另用 completion-arrival 計算；SRTF 平均12.75、上述 Priority 平均14.75。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "這題的 RR 確實漏了 time quantum，Priority 也未寫搶先規則；考場應先列假設再算，不能裝作條件完整。等待時間=完成−到達−CPU burst。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "SRTF",
            "Priority",
            "Round Robin",
            "time quantum 缺漏",
            "先列假設",
            "waiting=turnaround-burst"
          ],
          "subject": "作業系統",
          "subjectId": "operating-systems",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:calculation=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "計算機基礎"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "481a9688c105b5380a970ee1e521cf770d65629eccbda4abf6b18cd5d51e61cf"
          }
        },
        {
          "id": "97-E2",
          "number": "問答 2",
          "type": "essay",
          "prompt": "何謂資料庫完整性規則（integrity rules）？試舉例說明。",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "完整性規則是 DBMS 為使資料保持正確、一致、有效而強制的限制。\n1. Entity integrity：主鍵須唯一且不得為 NULL。例如 STUDENT.StudentID 不可重複或空白。\n2. Referential integrity：外鍵須為 NULL（若允許）或對應到被參照表現存的主鍵。例如 LOAN.ReaderID 必須存在於 READER，刪除讀者時須拒絕、連鎖或先處理借閱紀錄。\n3. Domain integrity：欄位值必須符合型別、範圍、格式與商業規則，例如 DueDate≥LoanDate、Copies≥0、Email 格式正確。\n可由 PRIMARY KEY、FOREIGN KEY、NOT NULL、UNIQUE、CHECK、交易與 trigger 實作。",
          "explanation": "至少寫出 entity 與 referential integrity，並各給一個資料表例子；只寫『資料不能錯』不夠。",
          "keyPoints": [
            "實體完整性",
            "參照完整性",
            "定義域完整性",
            "主鍵",
            "外鍵",
            "約束"
          ],
          "topic": "資料庫",
          "points": 10,
          "examYear": 97,
          "originalNumber": "問答 2",
          "originalType": "essay",
          "originalQuestion": "何謂資料庫完整性規則（integrity rules）？試舉例說明。",
          "referenceAnswer": "完整性規則是 DBMS 為使資料保持正確、一致、有效而強制的限制。\n1. Entity integrity：主鍵須唯一且不得為 NULL。例如 STUDENT.StudentID 不可重複或空白。\n2. Referential integrity：外鍵須為 NULL（若允許）或對應到被參照表現存的主鍵。例如 LOAN.ReaderID 必須存在於 READER，刪除讀者時須拒絕、連鎖或先處理借閱紀錄。\n3. Domain integrity：欄位值必須符合型別、範圍、格式與商業規則，例如 DueDate≥LoanDate、Copies≥0、Email 格式正確。\n可由 PRIMARY KEY、FOREIGN KEY、NOT NULL、UNIQUE、CHECK、交易與 trigger 實作。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "至少寫出 entity 與 referential integrity，並各給一個資料表例子；只寫『資料不能錯』不夠。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "實體完整性",
            "參照完整性",
            "定義域完整性",
            "主鍵",
            "外鍵",
            "約束"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "advanced",
            "score": 4,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "731dca16a86ba34724aa10c73039594679bc15d766f07d291f6ef3e04ff14e70"
          }
        },
        {
          "id": "97-E3",
          "number": "問答 3",
          "type": "essay",
          "prompt": "題圖為 ER：員工（身分證字號、技能）與專案計畫（計畫代號、計畫經費來源）之間為 N:M『參與』。在關聯式資料庫中應如何實作？",
          "options": [],
          "correctOptionKeys": [],
          "modelAnswer": "基本表：EMPLOYEE(EmployeeID PK)；PROJECT(ProjectID PK)。N:M 關係必須轉成交叉表 PARTICIPATION(EmployeeID FK→EMPLOYEE, ProjectID FK→PROJECT, PK(EmployeeID,ProjectID))；若參與本身有角色、時數、加入日，放在此表。題圖以雙線標示的『技能』與『計畫經費來源』若表示多值屬性，不能在單一欄塞清單，應另建 EMPLOYEE_SKILL(EmployeeID,Skill, PK兩欄) 與 PROJECT_FUNDING(ProjectID,FundingSource, PK兩欄)。如此每個值原子化、消除重複群組，並由外鍵維持參照完整性。",
          "explanation": "看到 M:N 就先想到 junction/associative table；看到多值屬性就拆子表。",
          "keyPoints": [
            "N:M",
            "交叉表",
            "複合主鍵",
            "外鍵",
            "多值屬性拆表"
          ],
          "topic": "ER 模型與關聯式設計",
          "points": 20,
          "examYear": 97,
          "originalNumber": "問答 3",
          "originalType": "essay",
          "originalQuestion": "題圖為 ER：員工（身分證字號、技能）與專案計畫（計畫代號、計畫經費來源）之間為 N:M『參與』。在關聯式資料庫中應如何實作？",
          "referenceAnswer": "基本表：EMPLOYEE(EmployeeID PK)；PROJECT(ProjectID PK)。N:M 關係必須轉成交叉表 PARTICIPATION(EmployeeID FK→EMPLOYEE, ProjectID FK→PROJECT, PK(EmployeeID,ProjectID))；若參與本身有角色、時數、加入日，放在此表。題圖以雙線標示的『技能』與『計畫經費來源』若表示多值屬性，不能在單一欄塞清單，應另建 EMPLOYEE_SKILL(EmployeeID,Skill, PK兩欄) 與 PROJECT_FUNDING(ProjectID,FundingSource, PK兩欄)。如此每個值原子化、消除重複群組，並由外鍵維持參照完整性。",
          "answerSource": "ai_inferred",
          "answerOfficial": false,
          "answerConfidence": "unrated",
          "verificationStatus": "pending_review",
          "detailedExplanation": "看到 M:N 就先想到 junction/associative table；看到多值屬性就拆子表。",
          "incorrectOptionReasons": [],
          "coreConcepts": [
            "N:M",
            "交叉表",
            "複合主鍵",
            "外鍵",
            "多值屬性拆表"
          ],
          "subject": "資料庫",
          "subjectId": "databases",
          "difficulty": {
            "level": "challenge",
            "score": 5,
            "status": "estimated",
            "method": "question_difficulty_heuristic_v1",
            "reasons": [
              "base:essay=3",
              "points_at_least_15:+1",
              "four_or_more_core_concepts:+1"
            ]
          },
          "prerequisites": [
            "資料表示與基本邏輯"
          ],
          "source": {
            "originalPdfFilename": "41-2.pdf",
            "localPath": "sources/pdfs/97_ntnu_glis_computer_intro.pdf",
            "page": null,
            "pageStatus": "pending_review",
            "officialUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
            "sourceIndexUrl": "https://www.lib.ntnu.edu.tw/collections/collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
            "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121",
            "sha256Status": "verified"
          },
          "gradable": true,
          "issues": [],
          "isDerived": false,
          "derivedFromQuestionId": null,
          "fingerprint": {
            "algorithm": "nfkc_casefold_alnum_sha256_v1",
            "sha256": "8101afff52a4d44c2b2cbf97023d53ba5efad14cd47094c06952240335dfdf29"
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "year": 115,
      "subject": "計算機概論",
      "format": "pdf",
      "filename": "115碩_圖書資訊學研究所_計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=110D33C0-7436-596C-92E7-6BE02F9E9CC0&handle=B92EFC3D-9A26-BCCE-D885-2610FF630C2D",
      "sha256": "c606687db55533cd3a3dfc0c48ff224ca206608004d0455380b5cce2c517b696"
    },
    {
      "year": 114,
      "subject": "計算機概論",
      "format": "pdf",
      "filename": "114碩_圖書資訊學研究所_計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7C01B2D8-7FAC-8886-E955-C9B45C1AD83D&handle=2F998994-FB05-19AE-87AA-813420BC4574",
      "sha256": "cafdb67d575d89577540128e112540a9a476b5d7dbc95e7e38cf56052903f398"
    },
    {
      "year": 113,
      "subject": "計算機概論",
      "format": "pdf",
      "filename": "113碩_圖書資訊學研究所_計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D9E551CF-B6DE-AB06-ABAF-BC1BD10C39C5&handle=9DE462F0-B9CB-1B4D-C450-0EA73DA5CF1A",
      "sha256": "1b1e6f5df51208fb3d51f6c3fed1fb1f9e4f3938a9f006481bacca3218ca8ada"
    },
    {
      "year": 112,
      "subject": "計算機概論",
      "format": "pdf",
      "filename": "112碩_圖資所_計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=97EA7997-50A4-E284-6505-735DF06032A6&handle=DD3ACBDF-D574-4939-F746-5A9B12433FDA",
      "sha256": "31134f9618c37cd715a7fb97b39dc7849816fff713d1c43d7f020f81a9f975ea"
    },
    {
      "year": 111,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "111碩_圖資所_電子計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=A60DC61E-BAF5-1214-72D6-AB67E20A4200&handle=BF42AFB8-D6D9-1268-CEAB-F58A51283BD6",
      "sha256": "76aef641c49cc48030d30f3ba1af7b60ee783a9d188385fd2c512155070274a4"
    },
    {
      "year": 110,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "110碩_圖資所_電子計算機概論1.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9876C460-A359-7C09-1C91-271D7A7E60C6&handle=0F47234A-4E13-F2D7-0E2D-E2C84E7F8931",
      "sha256": "0fe5403c22187e4c2117d0ef9efee70225dedcec36073990e537a3d4ed1d32ff"
    },
    {
      "year": 109,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "109碩_圖資所_電子計算機概論1.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=C694DFA8-5DF7-97BD-C669-75D3CDD914D8&handle=01A96486-52AA-A0D3-C2E8-2B9F45166300",
      "sha256": "871d8e38e92f5c8a55355062e1a75224e223c265e399de9d410d132b813039e7"
    },
    {
      "year": 108,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "108碩_圖資所_電子計算機概論2.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=D0471C44-C3C1-7232-E97E-4ECCA7062FD6&handle=EC770FFF-9389-8BAE-5A74-C7C3041D9200",
      "sha256": "a6ae126c6d4f122c8ca265fe84b7efae4969cf53e5e07ee468dae1222b2496c8"
    },
    {
      "year": 107,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "107碩_圖資所_電子計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=51FEEFFC-3496-4334-29F1-069EB9825B38&handle=E691407A-09C6-2A82-5C4B-A9B09A751136",
      "sha256": "17f71523be98436cd0e5442644e7100a130411d4d44a34c5014eb13b918bb43c"
    },
    {
      "year": 106,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "106碩_圖資所_電子計算機概論2.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=1B68961B-970A-1BF9-8F80-11D005B80D0E&handle=20378831-E183-1E27-FA6E-68430A8BD103",
      "sha256": "1975ff7e286933de76989c4afd8387a3577688cba0750fbf8dcc11dff1f91cf2"
    },
    {
      "year": 105,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "105碩_圖資所_電子計算機概論7.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=2A4F483E-D869-1611-31EA-DB7C799B3105&handle=77FB85C1-681F-D5CD-9438-D4DE11F277C5",
      "sha256": "8014c1c191dbef45952bcfd8916b580d843de54942a6e28b355d5718afddea9d"
    },
    {
      "year": 104,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "104碩_圖資所_電子計算機概論5.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=EFF5CDC1-D0AB-5A52-A6FF-8A4CAA7E500E&handle=0CEF1FE4-64B7-51E5-3E27-78C39F11E6B9",
      "sha256": "e1b97a8c6377a23e2e86527183652a26d9534a8498abd8ba0d783b43a2b477c9"
    },
    {
      "year": 103,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "103碩-圖資所-電子計算機概論5.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7CA7DA51-A630-13BB-836A-CE625389ECA2&handle=431966CE-E869-6439-6494-54762B983ACF",
      "sha256": "535bc4c67f142449ab978f3ca0727d35591da8b525aac056ee9ab6c9689f128c"
    },
    {
      "year": 102,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "03電子計算機概論.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=06CF353E-CD1B-3C66-9AA9-5093AF27C81E&handle=7BBD0C18-6B1A-A3ED-BE36-4CF91D80F66E",
      "sha256": "42b1132d4d1eb74b7e1655a30e26f236b0c4ce95229e9cc4236cab4138f8f842"
    },
    {
      "year": 101,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "101g-is-03.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=4036A822-F48C-9FE8-666A-4CCE694CF500&handle=5056892A-EE5E-DC33-F49E-295581F310E5",
      "sha256": "dc19e07575121298690fa1d37dcc604778c89e0c35b15ef45303ddef3a3479bb"
    },
    {
      "year": 100,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "100g-is-001.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=7D60D758-A003-487B-DAFD-B110EED8F0FA&handle=B32ECB2F-256C-C46E-A02D-68556867E69C",
      "sha256": "63175a409363551273508934f85995c35a4bc16b245131e4348cbc8d742f3589"
    },
    {
      "year": 99,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "99g-is-002.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=94F46182-0133-5CA2-AE2F-DFCFEAE9F37D&handle=10832CBE-0E7C-B203-A26E-3D9FEF2C55C5",
      "sha256": "f2a9e5fe7a60856509acc7e72c1eae4ec1abf101c6dc0b8d730107b7910bb493"
    },
    {
      "year": 98,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "983044.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=9479CD12-1D39-F270-7FD8-CADBBCA57530&handle=FE785C4F-98DC-F6AA-19F2-9CFB5FC6BC49",
      "sha256": "d7422efda88c3c2a4bb08ab5b97b6a4aa3fd4dbce6735ee35f444e76bcc35191"
    },
    {
      "year": 97,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "41-2.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=76B1A1A2-EFF3-0919-747A-D55CE12B19C2&handle=F40911CA-3FB3-47F4-F5A8-58B788F91B62",
      "sha256": "f29c882d7c6162ebd58392efbfb1ed7cc3dad6b17caae4bd07fc8908bc3ab121"
    },
    {
      "year": 96,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "96-240.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=5D99B8BD-FCC8-F0F2-74F6-3F41A986ECE7&handle=8BCB5ACE-70D3-E5C3-D345-FA1DC8B47210",
      "sha256": "5745b4f79aad29ff14bd36ca613496fbbb8c48465318f9b00ccb152e25418fdb"
    },
    {
      "year": 95,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "95-240.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=CD2D77F4-9EDE-8892-5B7B-987CD16A08EB&handle=48FD5EAD-1345-0806-F37D-7DDC3871559F",
      "sha256": "6f5720da8f8ec7ed098043053bd9aa91e2857c3c9169b36342345575c19df250"
    },
    {
      "year": 94,
      "subject": "電子計算機概論",
      "format": "pdf",
      "filename": "94-238.pdf",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=41FDFBC4-9E38-FF05-514F-A5EA57B8D77E&handle=009741EE-CDB2-901C-E5E7-5BB7FD3496BD",
      "sha256": "31d32fadeb652fa01debf1a6a398ca446ace55abc8decde2475250ded6b35c2e"
    },
    {
      "year": 93,
      "subject": "電子計算機概論",
      "format": "jpg",
      "filename": "93-210.jpg",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=E2FA6130-3977-31E9-60E7-86C73C6B64DF&handle=5C27A3E5-BDEC-453E-0D3D-EC211639E642",
      "sha256": "d6c55a31040f9603b6a8c2b9c0b89ba5067509e24fac9c3d30fd77f5271bccb8"
    },
    {
      "year": 92,
      "subject": "電子計算機概論",
      "format": "jpg",
      "filename": "92-210.jpg",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=03DCE31D-9BDC-F651-F19E-99A432665078&handle=763AB2BC-41E5-B719-E2C6-A9C156798C7E",
      "sha256": "5f8aafae89f2ad65ef0dad51c8aef3df5802456e9fdea551ece5ea7481141950"
    },
    {
      "year": 91,
      "subject": "電子計算機概論",
      "format": "jpg",
      "filename": "91-28.jpg",
      "sourceUrl": "https://www.lib.ntnu.edu.tw/sec_file.jsp?obj=E626E02F-85DC-020D-9EF8-40C98B868044&handle=D036A73D-8A00-D288-773E-9009795FDD93",
      "sha256": "58f16e25c4312125bc7e4f9a262e6b7383a428f57a764c0f6ef866c4a6d66dc5"
    }
  ],
  "validationSummary": {
    "sourceCount": 25,
    "parsedYearCount": 13,
    "questionCount": 187,
    "missingYearCount": 12,
    "errorCount": 0,
    "warningCount": 8
  }
};
