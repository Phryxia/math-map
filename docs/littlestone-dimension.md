# Littlestone 차원

# 개요

**Littlestone 차원(Littlestone dimension)** 은 가설들의 모임에서 하나를 맞히는 놀이에서, 상대가 학습자에게 강요할 수 있는 틀림의 최대 횟수다. $1$ 부터 $1000$ 사이의 수 하나를 정해 둔 사람에게 "이 수가 $x$ 이상인가" 를 묻고 답을 예측하는 놀이에서, 답을 바꿔 가며 숨기는 상대는 학습자가 아무리 영리해도 $9$ 번 정도는 틀리게 만들 수 있다.

Littlestone 차원은 이 최대 틀림 횟수를 가설 모임의 나무 구조로 정의하고, 그 수만큼만 틀리는 예측 방법을 준다.

# 직관

수 $a\in\lbrace 1,\dots,1000\rbrace$ 가 정해져 있고, 매 차례 상대가 $x$ 를 내면 학습자는 $x\ge a$ 인지 예측한 뒤 정답을 듣는다. 학습자는 아직 가능한 $a$ 들 가운데 과반이 주는 답을 예측한다. 틀릴 때마다 가능한 $a$ 의 수가 절반 이하로 줄어든다. $2^{10}$ 은 $1000$ 보다 크므로 틀림은 $9$ 번 이하다.

상대는 정답을 미리 정하지 않고, 학습자의 예측과 반대로 답하되 앞의 답들과 맞는 $a$ 가 남게만 한다. 상대가 남은 구간의 가운데 수를 물으면 어느 답을 해도 구간이 절반으로 줄 뿐 비지 않으므로, 구간에 수가 둘 이상 남은 동안 학습자를 계속 틀리게 할 수 있다. $1000$ 개가 한 개로 줄 때까지 $9$ 번을 틀리게 만든다.

$a$ 가 $\lbrack 0,1\rbrack$ 의 실수이면 구간이 비지 않고 한없이 반으로 줄므로, 상대는 학습자를 끝없이 틀리게 한다. 그런데 이 가설 모임의 [VC 차원](vc-dimension.md)은 $1$ 이어서, 무작위로 뽑은 표본으로 배우는 경우에는 표본 몇 개로 충분하다. 차례마다 최악의 질문을 받는 학습에서 어려움을 재는 수가 Littlestone 차원이다.

# 정의

## 틀림 나무

$X$ 는 점의 집합이고 $H$ 는 함수 $h:X\to\lbrace 0,1\rbrace$ 의 모임이다. 깊이 $d$ 인 완전 이진나무의 내부 마디마다 $X$ 의 점을 붙인 것을 **틀림 나무(mistake tree)** 라 한다. 뿌리에서 잎까지의 경로는 $d$ 개의 점 $x_1,\dots,x_d$ 와, 왼쪽으로 가면 $0$, 오른쪽으로 가면 $1$ 인 답 $y_1,\dots,y_d$ 를 정한다.

모든 경로에서 $h(x_i)=y_i$ ($i=1,\dots,d$) 인 $h\in H$ 가 있으면 $H$ 가 그 나무를 **부순다(shatter)** 고 한다. $H$ 가 부수는 틀림 나무의 최대 깊이를 $H$ 의 **Littlestone 차원** $\mathrm{Ldim}(H)$ 라 하고, 깊이에 상한이 없으면 $\infty$ 로 둔다.

직관 절의 $1000$ 개 문턱 함수 $h_a(x)=\mathbf 1\lbrack x\ge a\rbrack$ 는 가운데 수를 묻는 깊이 $9$ 의 나무를 부순다.

## 온라인 학습의 틀림 횟수

차례 $t=1,2,\dots$ 마다 상대가 $x_t$ 를 내고, 학습자가 $\hat y_t$ 를 예측하고, 상대가 $y_t$ 를 알린다. 모든 답이 어떤 $h\in H$ 와 맞아야 한다는 조건 아래에서, 학습 방법 $A$ 가 가장 나쁜 상대에게 당하는 틀림 횟수를 $M_A(H)$ 라 한다.

$$
M_A(H)=\sup\sum_t\mathbf 1\lbrack\hat y_t\ne y_t\rbrack
$$

상한은 $H$ 와 맞는 모든 상대에 대해 잡는다.

# 성질

## Littlestone 정리

정리(Littlestone)[^1]. 결정적인 학습 방법 전체에 걸친 $M_A(H)$ 의 최솟값은 $\mathrm{Ldim}(H)$ 다.

아래쪽 한계. 상대가 깊이 $d$ 의 부서진 나무의 뿌리부터 마디의 점을 내고, 학습자의 예측과 반대인 쪽 자식으로 내려간다. 부서진 나무이므로 끝까지 맞는 $h$ 가 있고, 학습자는 $d$ 번 틀린다.

위쪽 한계. 지금까지의 답과 맞는 가설의 모임을 $V$ 라 하고, 점 $x$ 와 답 $y$ 에 대해 다음과 같이 둔다.

$$
V_{x,y}=\lbrace h\in V:h(x)=y\rbrace
$$

표준 최적 방법(standard optimal algorithm)은 $\mathrm{Ldim}(V_{x,y})$ 가 큰 쪽의 $y$ 를 예측한다. $\mathrm{Ldim}(V_{x,0})$ 과 $\mathrm{Ldim}(V_{x,1})$ 이 둘 다 $\mathrm{Ldim}(V)$ 와 같다고 하자. 뿌리에 $x$ 를 두고 두 자식에 각각의 나무를 붙이면 $V$ 가 더 깊은 나무를 부수므로 모순이다. 그래서 틀릴 때마다 $\mathrm{Ldim}(V)$ 가 $1$ 이상 줄어든다.

## 다른 양과의 비교

$H$ 가 유한하면 다음이 성립한다.

$$
\mathrm{VCdim}(H)\le\mathrm{Ldim}(H)\le\log_2\vert H\vert
$$

왼쪽은 크기 $d$ 의 부서진 집합의 점을 깊이마다 차례로 붙인 나무가 부서지기 때문이다. 오른쪽은 깊이 $d$ 의 부서진 나무의 잎 $2^d$ 개마다 서로 다른 가설이 필요하기 때문이다. 과반 예측으로 $\log_2\vert H\vert$ 번 이하로 틀리는 직관 절의 방법을 반분 방법(halving algorithm)이라 한다.

직관 절의 실수 문턱 함수는 VC 차원이 $1$ 이고 Littlestone 차원이 $\infty$ 여서 두 차원의 차는 한없이 클 수 있다.

## 반그래프와의 관계

$h_i(x_j)=\mathbf 1\lbrack i\le j\rbrack$ 인 $h_1,\dots,h_k\in H$ 와 $x_1,\dots,x_k\in X$ 가 있으면 $H$ 가 크기 $k$ 의 반그래프를 포함한다고 한다. $H$ 가 크기 $k$ 의 반그래프를 포함하면 $\mathrm{Ldim}(H)\ge\lfloor\log_2k\rfloor$ 이고, $\mathrm{Ldim}(H)\ge d$ 이면 크기 $\lfloor\log_2d\rfloor$ 의 반그래프를 포함한다[^3]. 그래서 Littlestone 차원이 유한한 것과 반그래프의 크기가 유한한 것은 동치다. [안정 정규성 보조정리](stable-regularity-lemma.md)가 다루는 그래프는 이 조건을 만족하는 그래프다.

# 활용

- 잡음이 있는 온라인 학습. 답이 어떤 가설과도 맞지 않을 수 있을 때, $T$ 차례 동안 가장 좋은 가설보다 더 틀리는 횟수의 최솟값은 $\sqrt{\mathrm{Ldim}(H)\thinspace T}$ 의 상수배 이상이고 $\sqrt{\mathrm{Ldim}(H)\thinspace T\log T}$ 의 상수배 이하다[^2]. 상한은 표준 최적 방법을 전문가로 삼은 [곱셈 가중치 절차](multiplicative-weights.md)로 얻는다.
- 차등 정보보호 학습. 개인 하나의 자료를 바꿔도 출력 분포가 거의 같은 학습 방법으로 $H$ 를 PAC(probably approximately correct) 학습할 수 있는 것은 $\mathrm{Ldim}(H)$ 가 유한한 것과 동치다[^3][^4]. 직관 절의 실수 문턱 함수는 VC 차원이 $1$ 인데도 이런 방법으로 배울 수 없다.
- [모형이론](model-theory.md). 공식 $\varphi(x,y)$ 가 정하는 가설 모임의 Littlestone 차원이 유한한 것은 그 공식이 안정(stable)인 것, 곧 큰 반그래프를 만들지 않는 것과 같다. [안정 이론](stable-theories.md)이 이 조건으로 이론을 분류한다.

[^1]: N. Littlestone, "Learning quickly when irrelevant attributes abound: a new linear-threshold algorithm", Machine Learning 2 (1988), 285–318.
[^2]: S. Ben-David, D. Pál, S. Shalev-Shwartz, "Agnostic online learning", Proceedings of the 22nd Conference on Learning Theory (2009).
[^3]: N. Alon, R. Livni, M. Malliaris, S. Moran, "Private PAC learning implies finite Littlestone dimension", Proceedings of the 51st ACM Symposium on Theory of Computing (2019), 852–860.
[^4]: M. Bun, R. Livni, S. Moran, "An equivalence between private classification and online prediction", Proceedings of the 61st IEEE Symposium on Foundations of Computer Science (2020), 389–402.

# 연관 문서

## 선수지식

- [VC 차원](vc-dimension.md)
- [곱셈 가중치 절차](multiplicative-weights.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #combinatorics #logic
