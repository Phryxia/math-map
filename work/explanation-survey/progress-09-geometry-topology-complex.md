# 진행 09-geometry-topology-complex

상태: 진행 중(코디네이터 신호마다 10개씩). 끝낸 문서 31 / 347. 다음 문서는 32번 knot-invariants.

순서는 `node dev/graph.mjs topo` 에서 이 묶음 문서만 뽑은 순서다. batch-09 목록 파일은 가나다순이라 그대로 쓰지 않는다. GitHub 렌더 검사는 12-12 아이겐 지시로 돌리지 않는다.

## 끝낸 문서

| id | 고친 요지 |
| - | - |
| complex-analysis-overview | 인라인 분수, 에서의, 와의, 과의, 로의, 로서의, 동치 |
| differential-geometry-overview | 목록 설명 8곳: 붙, 자리, 에서의, 과의 |
| complex-numbers | qquad, 인라인 합, 다음이 세 곳, 증명의 요지, Fourier 활용 문장 |
| fundamental-theorem-of-algebra | 다음이, 증명의 요지, 대수적 증명의 분해체와 2 군 논법을 바로잡음, 각주 대시와 빈 줄 |
| cauchy-root-bound | 인라인 합, 표시식 합 첨자, 정리 표지 셋, 증명의 요지 셋, 다음이, 각주 위치 |
| enestrom-kakeya-theorem | qquad, 표시식 최소 최대 첨자, 표시식 합 첨자, 인라인 분수와 합, 다음과 같다, 붙 |
| gauss-lucas-theorem | quad, 인라인 분수와 합, 표시식 합 첨자, 증명 표지, 다음과 같다, 자리, 각주 빈 줄 |
| topology-overview | 목록 설명 13곳: 붙, 과의, 로의, 에서의 |
| metric-spaces | aligned, text, qquad, 수렴 정의 표시식, 표시식 뒤 문장 이음 셋, 동치, 인라인 합, 대괄호, 각주 위치 |
| topology | 표시식 교집합 첨자, 표시식 뒤 문장 이음, tfrac, 다음 셋을, 각주 위치 |
| compactness | 표시식 합집합 첨자와 qquad, 밑줄 이스케이프, 동치 넷, 과의, 붙, 대괄호, 각주 위치 |
| connectedness | 표시식을 산문과 gathered 로, 증명의 요지, 자리, 다음은, 와의 |
| filters-and-nets | 밑줄 이스케이프, 동치 여섯, 인라인 곱, 와의, 붙, 각주 위치 |
| fundamental-group | quad 표시식, cases 와 tfrac, 밑줄 이스케이프, 각주 위치와 빈 줄, 에서의 |
| covering-spaces | 대괄호, 다음이, 증명의 요지, 동치, 표시식 뒤 문장 이음, 에서의, 아래 고리가 모두 벌어진다는 문장을 수축하지 않는 고리로 바로잡음 |
| heine-borel | text 표시식, 밑줄 이스케이프 셋, 증명의 요지, 과의, 에서의, 각주 대시, RCA0 위의 동치로 명시 |
| homology | text 와 qquad 정의식, 표시식 합 첨자 둘, 표시식 뒤 문장 이음, 동치, 과의, 와의, 에서의 넷, 각주 위치와 빈 줄 |
| brouwer-fixed-point | 정리 표지 셋, 밑줄 이스케이프 둘, 로의 셋, 자리, 붙, 과의, 표시식 뒤 문장 이음 |
| borsuk-ulam | 증명의 요지 셋, cases 와 qquad, 표시식 뒤 문장 이음 둘, 자리 둘, 붙, 닿, 목걸이 분할 증명을 모멘트 곡선으로 바로잡음, 햄 샌드위치의 측도 조건 |
| cohomology | 한 줄 표시식 넷, qquad, 밑줄 이스케이프, 인라인 직합, 증명의 요지, 과의, 컵곱 면 설명과 Whitney 합 공식을 바로잡음 |
| compactly-supported-cohomology | 밑줄 이스케이프 넷, 표시식 극한 첨자, 다음과 같다, 축소 코호몰로지 차수를 바로잡음, Euler 지표 용어 |
| euler-characteristic | 표시식 합 첨자 둘, qquad 와 text, 다음과 같다 둘, 다음이 둘, 증명 표지, 붙, 곡면 분류를 경계 없는 곡면으로 명시, 각주 빈 줄 |
| homotopy-equivalence | qquad 표시식 셋, 밑줄 이스케이프 여덟, 다음을 둘, 다음이, 증명의 요지, 과의, 짓누르다 |
| homotopy-groups | text 표시식, 증명의 요지와 다음이, 다음을, 각주 위치, 와의 |
| cw-complexes | 한 줄 표시식 다섯, text 와 cases, 밑줄 이스케이프 열 남짓, 인라인 합집합, 표시식 합과 서로소 합 첨자, 다음이 둘, 증명의 요지, 동치, 각주 위치 셋 |
| fibrations | qquad 와 text, 밑줄 이스케이프 셋, 다음은, 다음을, 증명의 요지, 피복 지수를 지표로 적은 것을 바로잡음 |
| freudenthal-suspension | 밑줄 이스케이프 열 남짓, 표시식 극한 첨자, 표시식 뒤 문장 이음 둘, 다음이 셋, 증명의 요지, quad, 자리, 각주 빈 줄 |
| homotopy-extension-property | 에서의, 동치, 증명의 요지와 축약이 A 안에서 일어나야 함을 명시 |
| hopf-invariant | 밑줄 이스케이프 여섯, qquad 표시식, 다음을, 증명의 요지, 각주 위치, 붙, 닿, 합의 사상뿔이 붙인 공간과 호모토피 동치라는 틀린 문장을 사상으로 견주는 논법으로 바로잡음 |
| hurewicz-theorem | qquad 표시식, 밑줄 이스케이프, 표시식 뒤 문장 이음 둘, 인라인 곱과 bigvee, 증명의 요지, 에서의, 각주 위치 셋과 빈 줄, 쓰이지 않던 각주 1 연결 |
| kakutani-fixed-point | 자리 셋, 에서의 둘, 표시식 뒤 문장 이음, 소비자 문제 문장 |

## 남긴 문제

없음.
