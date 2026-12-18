# 유한 단순군 분류

# 개요

**유한 단순군 분류(classification of finite simple groups)** 는 더 작은 군으로 쪼갤 수 없는 유한군을 빠짐없이 나열한 정리다. 정사면체를 제자리로 돌리는 회전 $12$ 개의 군은 마주 보는 모서리의 중점을 잇는 축으로 반 바퀴 도는 회전 셋과 항등 회전이 이루는 정규부분군을 가지고, 이것을 따라 쪼개면 위수 $3,2,2$ 인 조각으로 나뉜다. 정이십면체를 제자리로 돌리는 회전 $60$ 개의 군은 이렇게 쪼갤 수 없다.

모든 유한군은 쪼갤 수 없는 조각들로 유일하게 나뉘므로, 조각이 될 수 있는 군을 전부 나열하면 유한군의 재료를 전부 아는 것이다. 분류 정리는 그 조각이 소수 위수 순환군, 교대군, Lie 형 군의 계열, 26 개의 예외 가운데 하나임을 보인다.

# 직관

정규부분군이 자기 자신과 자명군뿐이고 위수가 1 보다 큰 군을 단순군(simple group)이라 한다. 정규부분군이 있으면 몫군을 만들어 쪼갤 수 있으니, 단순군은 더 쪼갤 수 없는 군이다.

유한군 $G$ 의 다음 사슬에서 각 몫 $G_{i+1}/G_i$ 가 단순군이면 이 사슬을 합성열이라 한다.

$$
1=G_0\triangleleft G_1\triangleleft\cdots\triangleleft G_k=G
$$

Jordan–Hölder 정리(Jordan–Hölder theorem)에 따르면, 합성열에서 나오는 단순군 목록은 열을 어떻게 잡든 순서와 동형을 빼고 유일하다. 곧 모든 유한군에는 유일하게 정해진 소인수분해가 있고, 단순군이 그 소인수 역할을 한다.

그러면 단순군을 전부 알 수 있는가를 묻는다. 답이 유한 단순군 분류 정리다[^1].

> 모든 유한 단순군은 다음 중 하나다. 소수 위수 순환군, 교대군 $A_n$ 가운데 $n\ge5$ 인 것, Lie 형 군 16 개 족, 그리고 26 개의 산재군.

100 명 넘는 수학자가 1950 년대부터 1980 년대까지 500 편 가까운 논문에 나누어 쓴 증명이고, 전부 합치면 15000 쪽이 넘는다. 1983 년에 Gorenstein 이 완성을 선언했으나 준박형(quasithin) 경우에 빈 곳이 있었고, Aschbacher 와 Smith 가 2004 년에 1200 쪽짜리 두 권으로 메웠다.

결론의 마지막 26 개는 어떤 무한 계열에도 속하지 않는 예외들이고, 그 중 가장 큰 [괴물군](monstrous-moonshine.md)의 위수는 약 $8\times10^{53}$ 이다.

위수 12 인 군 둘을 본다. $A_4$ 의 합성열 $1\triangleleft\mathbb Z/2\triangleleft V_4\triangleleft A_4$ 의 조각은 $\mathbb Z/2,\mathbb Z/2,\mathbb Z/3$ 이고 순환군 $\mathbb Z/12$ 의 조각도 같다. 두 군은 동형이 아니므로 조각 목록만으로는 군이 정해지지 않는다. 정수의 소인수분해와 다른 점이다.

조각이 무엇인지 모르면 조각을 이어 군을 만드는 문제를 시작할 수 없으므로 분류는 두 단계로 나뉜다. 분류 정리는 어떤 단순군이 있는지를 정한다. 주어진 조각을 어떻게 이어 군을 만들 수 있는지는 [군 확대](group-extensions.md) 문제이고 [코호몰로지](cohomology.md)가 다룬다.

# 정의

## 단순군

군 $G\ne1$ 의 정규부분군이 $1$ 과 $G$ 뿐이면 $G$ 를 **단순군(simple group)** 이라 한다. 위수 $3$ 인 순환군 $\mathbb Z/3$ 은 진부분군이 없으므로 단순군이다. $S_3$ 은 짝순열의 부분군 $A_3$ 이 정규부분군이므로 단순군이 아니다.

## 합성열과 합성인자

각 항이 바로 앞 항의 정규부분군이고 이웃한 두 항의 몫이 단순군인 사슬 $1=G_0\triangleleft G_1\triangleleft\cdots\triangleleft G_k=G$ 를 **합성열(composition series)** 이라 하고, 그 몫들을 **합성인자(composition factor)** 라 한다. $1\triangleleft A_3\triangleleft S_3$ 은 합성열이고 합성인자는 $A_3\cong\mathbb Z/3$ 과 $S_3/A_3\cong\mathbb Z/2$ 다.

합성인자가 전부 가환인 군을 [가해군](solvable-groups.md)이라 한다. $S_3$ 은 가해군이다.

# 성질

## 가환 단순군

가환군의 모든 부분군은 정규이므로, 가환 단순군은 진부분군이 없는 군, 곧 $p$ 가 소수인 순환군 $\mathbb Z/p$ 다.

## 합성인자의 유일성

Jordan–Hölder 정리에 의해 유한군의 합성인자는 순서와 중복을 셈하여 유일하게 정해진다.

## 분류 정리의 네 갈래

분류 정리의 목록은 다음 네 갈래다.

- 순환군 $\mathbb Z/p$ 는 $p$ 가 소수일 때 유일한 가환 단순군이다.
- 교대군 $A_n$ 은 $n\ge5$ 에서 단순하다. $n=5$ 에서 위수 60 이고 이것이 최소 비가환 단순군이다.
- Lie 형 군(group of Lie type). [유한체](finite-fields.md) $\mathbb F_q$ 위의 [Lie 대수](lie-algebras.md)에서 만든 [Chevalley 군](chevalley-groups.md)과 그 [뒤틀린 변종](twisted-chevalley-groups.md)이다. 고전형 $A_n(q)=\mathrm{PSL}(n+1,q)$, $B_n(q)$, $C_n(q)$, $D_n(q)$ 와 예외형 $G_2(q),F_4(q),E_6(q),E_7(q),E_8(q)$ 가 있고, 도표 자기동형으로 뒤튼 ${}^2A_n(q),\thinspace{}^2D_n(q),\thinspace{}^3D_4(q),\thinspace{}^2E_6(q)$ 와 Suzuki 군 ${}^2B_2(q)$ 와 Ree 군 ${}^2G_2(q),\thinspace{}^2F_4(q)$ 가 이어진다. 모두 16 개 족이다.
- 산재군(sporadic group) 26 개. 위 어디에도 속하지 않는 것들.

Dynkin 도표 분류가 여기서 다시 나타난다. 연속군의 분류 목록이 그대로 유한군의 분류 목록 대부분을 이룬다. 복소 단순 Lie 대수의 분류와 유한 단순군 분류가 같은 조합적 구조를 공유한다는 뜻이다.

## 산재군

26 개 중 5 개는 1861–1873 년에 Mathieu 가 다중추이 순열군을 찾다가 발견했다. $M_{11},M_{12},M_{22},M_{23},M_{24}$ 다. 나머지 21 개는 1965 년 이후 20 년 사이에 쏟아져 나왔다.

괴물군 $\mathbb M$ 의 부분군의 몫으로 얻어지는 20 개를 행복한 가족(happy family)이라 부르고, 남은 다음 6 개를 파리아(pariah)라 부른다.

$$
J_1,\thinspace J_3,\thinspace J_4,\thinspace \mathrm{Ru},\thinspace \mathrm{O'N},\thinspace \mathrm{Ly}
$$

행복한 가족은 다시 세 층으로 나뉘는데, 첫 층이 [Mathieu 군](mathieu-groups.md) 5 개([Golay 부호](golay-codes.md)에서 나온다), 둘째 층이 [Leech 격자](leech-lattice.md)의 Conway 군과 그 관련 군들, 셋째 층이 괴물 주변이다. [구 채우기](sphere-packing.md)에서 본 24 차원 Leech 격자가 여기서도 중심에 있다.

## A₅ 의 단순성과 켤레류

정규부분군은 [켤레류](conjugacy-classes.md)의 합집합이고 항등원을 포함하며 위수가 군 위수의 약수다. 이 세 조건만으로 $A_5$ 의 단순성이 나온다.

가능한 정규부분군의 위수가 $1$ 과 $60$ 뿐이므로 $A_5$ 는 단순하다. 5 차 순환군이 $S_5$ 안에서는 켤레류 하나였다가 $A_5$ 에서 크기 12 짜리 둘로 쪼개지는 것이 결정적이다. 두 조각이 12 씩이라 어느 쪽도 단독으로는 위수 조건을 만족시키지 못한다.

같은 논법이 $n\ge5$ 인 일반 $A_n$ 으로 확장되고, 위수 60 미만의 비가환 군이 전부 가해임은 [Sylow 정리](sylow-theorems.md)의 세기 논증으로 따로 보인다. 두 사실을 합치면 $A_5$ 가 최소 비가환 단순군이다.

## 작은 위수의 우연한 동형

분류 목록에는 겹침이 있다. 같은 군이 두 갈래에 나타나는 경우이고, 다음 동형들이 그 예다.

$$
\begin{gathered}
A_5\cong\mathrm{PSL}(2,4)\cong\mathrm{PSL}(2,5)\cr
A_6\cong\mathrm{PSL}(2,9)\cr
A_8\cong\mathrm{PSL}(4,2)
\end{gathered}
$$

$\mathrm{PSL}(2,7)\cong\mathrm{PSL}(3,2)$ 도 있다. 위수 168 인 이 군은 [Klein 사차곡선](klein-quartic.md)의 자기동형군이자 Fano 평면의 자기동형군이다. 작은 위수에서는 서로 다른 구성이 자꾸 같은 군을 낳고, 위수가 커지면 이런 우연이 사라진다.

## Feit–Thompson 정리

Feit–Thompson 정리에 따르면, 홀수 위수 유한군은 가해군이다.

동치인 진술은 비가환 단순군의 위수가 짝수라는 것이다. 1963 년에 발표됐고 증명이 255 쪽으로 저널 한 호를 통째로 차지했다.

짝수 위수라는 것은 [Cauchy 정리](cauchy-theorem-groups.md)로 위수 2 인 원소 $t$ 가 있다는 뜻이고, 그러면 [중심화군](normalizer.md) $C_G(t)$ 를 들여다볼 수 있다. Brauer 가 위수 2 인 원소의 중심화군의 동형류를 고정하면 그것을 갖는 단순군이 유한개뿐임을 보였으므로, 분류가 가능한 중심화군을 나열하고 각각에서 군을 복원하는 유한한 작업으로 바뀐다. 그 작업의 양이 매우 컸다.

## 국소해석

증명의 방법론을 **국소해석**이라 한다. 군 전체를 보는 대신 소수 $p$ 에 대한 Sylow $p$ 부분군의 정규화군 같은 국소 부분군을 보고 그 구조에서 전체를 복원한다. Sylow 2-부분군의 구조가 첫 갈림길이다.

| 갈래 | 나오는 군 |
| --- | --- |
| 2-랭크가 작다 | 고전군 일부, 산재군 일부 |
| 특성 2 유형 | 표수 2 의 Lie 형 군 |
| 일반 유형 | 신호자 함자 정리를 거쳐 교대군, Lie 형 군, 산재군 |

가지마다 다른 도구가 쓰인다. 융합(fusion) 분석, 신호자 함자, [지표론](group-representations.md)의 예외적 지표 방법이 층층이 쌓인다.

## 증명의 단계

1. **Feit–Thompson**: 비가환 단순군은 짝수 위수다. Sylow 2-부분군이 자명하지 않다.
2. **Sylow 2-부분군의 구조로 분기**: 2-랭크가 작은 경우, 특성 2 유형인 경우, 일반 경우로 나눈다.
3. **신호자 함자 정리**(Gorenstein–Walter, Aschbacher): 일반 경우에서 홀수 소수 쪽 구조를 통제해 "표준 부분군" 을 찾아낸다.
4. **표준 부분군에서 복원**: 중심화군의 동형류가 주어지면 군을 유한개로 좁히고, 각각을 개별 논문이 처리한다.
5. **준박형 경우**: 2004 년에 Aschbacher–Smith 가 마무리한 마지막 구멍이다.

증명의 길이 자체가 문제로 남아 있다. 한 사람이 전부 검증할 수 없는 정리를 어디까지 믿을 것인가 하는 물음이 계속 나왔고, Gorenstein–Lyons–Solomon 의 "2 세대 증명" 프로젝트가 논리를 재정비해 10 권 남짓으로 줄이는 작업을 40 년째 진행 중이다.

## ATLAS

Conway, Curtis, Norton, Parker, Wilson 이 1985 년에 낸 *ATLAS of Finite Groups* 는 작은 단순군들의 [지표표](character-table.md), 극대부분군, 자기동형군을 표로 정리한 책이다. 괴물군의 $194\times194$ 지표표도 여기 있다.

괴물 달빛의 출발점인 $196883$ 이라는 수도 이 표에서 읽은 것이다. 분류 작업이 만든 자료가 전혀 다른 분야의 추측을 낳았다.

# 활용

## 방정식의 가해성

$A_5$ 가 단순하므로 $S_5$ 의 합성인자에 비가환 단순군이 들어가고, $S_5$ 는 가해군이 아니다. [Galois 이론](galois-theory.md)으로 Galois 군이 $S_5$ 인 5 차 방정식은 근호로 풀리지 않는다.

분류 정리 이전에도 $A_5$ 의 단순성만으로 이 결론은 나왔다. 다만 "왜 4 차까지는 되고 5 차부터 안 되는가" 라는 물음의 답은 $A_4$ 는 가해이고 $A_5$ 는 단순이라는 군의 성질이다.

## 부호와 격자

Mathieu 군 $M_{24}$ 는 확장 이진 Golay 부호 $[24,12,8]$ 의 자기동형군이다. 그 부호에서 Leech 격자가 만들어지고, Leech 격자의 자기동형군에서 Conway 군이 나오고, 거기서 산재군 여러 개가 나온다. [오류정정부호](error-correcting-codes.md)의 조합적 구성이 산재군의 절반 가까이를 낳는다.

## 괴물 달빛

괴물 달빛은 26 개 산재군 가운데 행복한 가족 20 개가 하나의 [정점작용소대수](vertex-operator-algebras.md)에서 나옴을 보였다. 파리아 6 개는 이 구성에 들어가지 않는다.

## 순열군과 계산

분류 정리는 순열군론의 여러 정리에 직접 쓰인다. 2-추이 순열군의 분류, 원시 순열군의 O'Nan–Scott 정리, 유한 단순군의 극대부분군 목록이 모두 분류에 의존한다. 계산 대수 시스템(GAP, Magma)의 군 알고리즘도 이 목록을 데이터로 갖고 있다.

그래서 "분류 정리를 쓰면" 이라는 단서를 단 정리가 많다. 15000 쪽을 인용하는 한 줄이 되는 셈이라, 분류에 의존하지 않는 증명을 따로 찾는 연구도 이어진다.

[^1]: 개괄은 M. Aschbacher, "The Status of the Classification of the Finite Simple Groups", *Notices AMS* 51 (2004) 와 R. Solomon, "A Brief History of the Classification of the Finite Simple Groups", *Bull. AMS* 38 (2001). 교과서는 D. Gorenstein, *Finite Simple Groups: An Introduction to Their Classification* (1982). 데이터는 J. Conway 외, *ATLAS of Finite Groups* (1985). Feit–Thompson 은 *Pacific J. Math.* 13 (1963).

# 연관 문서

## 선수지식

- [Sylow 정리](sylow-theorems.md)
- [군의 표현](group-representations.md)

## 더 알아보기

- [군 확대](group-extensions.md)
- [Mathieu 군](mathieu-groups.md)
- [괴물 달빛 추측](monstrous-moonshine.md)

#group_theory #algebra #combinatorics #theorem
