# Steinhaus 정리

# 개요

**Steinhaus 정리(Steinhaus theorem)** 는 길이가 양수인 실수 집합을 조금만 옮기면 원래 집합과 반드시 겹친다는 정리다. 구간 $\lbrack 0,1\rbrack$ 은 $0.3$ 만큼 옮겨도 $\lbrack 0.3,1\rbrack$ 에서 원래 구간과 겹친다. 그런데 $\lbrack 0,1\rbrack$ 에서 유리수마다 그 둘레의 작은 구간을 파낸 집합은 길이가 양수이면서 구간을 하나도 포함하지 않아서, 옮겼을 때 겹치는지 그림으로는 알 수 없다.

Steinhaus 정리는 이런 집합도 옮긴 거리가 어느 한계보다 작으면 원래 집합과 겹친다는 것을 보여, 집합 안의 두 점의 차가 $0$ 근처의 수를 전부 채운다는 결론을 낸다.

# 직관

$A=\lbrack 0,1\rbrack$ 을 $t$ 만큼 옮긴 $A+t$ 가 $A$ 와 겹치는 부분의 길이를 $g(t)$ 라 한다. $0\le t\le 1$ 이면 겹치는 부분은 $\lbrack t,1\rbrack$ 이므로 $g(t)=1-t$ 이고, $t$ 가 음수일 때도 같아서 $g(t)=1-\vert t\vert$ 다. $t$ 가 $0$ 에서 멀어질수록 겹침이 조금씩 줄 뿐 갑자기 없어지지 않는다.

이번에는 $\lbrack 0,1\rbrack$ 의 유리수를 $q_1,q_2,q_3,\dots$ 으로 줄 세우고, $q_n$ 을 가운데로 하는 길이 $2^{-n}/4$ 인 열린 구간을 전부 파낸 집합을 $A$ 라 한다. 파낸 길이의 합은 $1/4$ 이하이므로 $A$ 의 길이는 $3/4$ 이상이다. 어떤 구간도 유리수를 포함하므로 $A$ 는 구간을 하나도 포함하지 않는다.

$A$ 는 $\lbrack 0,1\rbrack$ 안에 있고 $A+t$ 는 $\lbrack t,1+t\rbrack$ 안에 있으므로, 둘 다 길이가 $1+\vert t\vert$ 인 구간 하나에 들어간다. 두 집합의 길이는 각각 $3/4$ 이상이어서 합이 $3/2$ 이상이다. 겹치지 않으면 이 합이 $1+\vert t\vert$ 이하여야 하므로, $\vert t\vert\lt 1/2$ 이면 $A$ 와 $A+t$ 는 겹친다.

이 계산은 $A$ 가 자기를 담는 구간의 절반보다 많이 차지했기 때문에 된다. 길이가 양수인 집합은 어떤 작은 구간에서는 그 구간의 절반보다 많이 차지하므로, 그 구간 안에서 같은 계산을 하면 된다. $A$ 와 $A+t$ 가 점 $x$ 에서 겹치면 $x$ 와 $x-t$ 가 둘 다 $A$ 의 점이므로 $t$ 는 $A$ 의 두 점의 차다.

# 정의

## 차의 집합

$A\subseteq\mathbb R^n$ 에 대해 다음 집합을 $A$ 의 **차의 집합(difference set)** 이라 한다.

$$
A-A=\lbrace x-y\mid x,y\in A\rbrace
$$

$x\in A\cap(A+t)$ 이면 $x\in A$ 이고 $x-t\in A$ 이므로 $t=x-(x-t)\in A-A$ 다. 거꾸로 $t=x-y$ 이면 $x\in A\cap(A+t)$ 다. 그래서 $t\in A-A$ 는 $A\cap(A+t)\ne\varnothing$ 과 동치다. 직관 절의 $A=\lbrack 0,1\rbrack$ 에서는 $A-A=\lbrack -1,1\rbrack$ 이다.

## 정리의 진술

$\lambda$ 를 $\mathbb R^n$ 의 Lebesgue [측도](measure.md)라 한다. Steinhaus 정리는 다음 진술이다[^1].

$A\subseteq\mathbb R^n$ 이 Lebesgue 가측이고 $\lambda(A)\gt 0$ 이면, 어떤 $\delta\gt 0$ 이 있어 $\vert t\vert\lt\delta$ 인 모든 $t$ 가 $A-A$ 에 속한다.

직관 절에서 유리수 둘레를 파낸 집합은 $\delta=1/2$ 로 이 진술을 만족한다.

# 성질

## 증명

증명은 Lebesgue 측도의 정칙성(regularity)에서 시작한다. 정칙성에 따라 $A$ 안에 $0\lt\lambda(K)\lt\infty$ 인 [콤팩트](compactness.md)집합 $K$ 가 있고, $K$ 를 포함하는 열린집합 $U$ 를 $\lambda(U)\lt 2\lambda(K)$ 가 되게 고를 수 있다. $K$ 는 콤팩트이고 $U$ 의 여집합은 닫혀 있으며 둘이 겹치지 않으므로, 두 집합 사이의 거리 $\delta$ 가 양수다.

$\vert t\vert\lt\delta$ 이면 $K+t\subseteq U$ 다. $K$ 와 $K+t$ 가 겹치지 않으면 둘 다 $U$ 안에 있으므로 다음 부등식이 나온다.

$$
\lambda(U)\ge\lambda(K)+\lambda(K+t)=2\lambda(K)
$$

이 부등식은 $U$ 를 고른 방법과 어긋난다. 그러므로 $K\cap(K+t)\ne\varnothing$ 이고 $t\in K-K\subseteq A-A$ 다. 직관 절의 계산처럼 $K$ 가 $U$ 의 절반보다 많이 차지한다는 것만 썼다.

## 두 집합의 합

$\lambda(A)\gt 0$ 이고 $\lambda(B)\gt 0$ 이면, $A$ 와 $B$ 에서 한 점씩 골라 더한 수의 집합 $A+B$ 는 구간을 포함한다. 두 집합을 유한 측도로 줄여 놓고 다음 함수를 본다.

$$
h(t)=\lambda\bigl(A\cap(t-B)\bigr)=\int\mathbf 1_A(x)\mathbf 1_B(t-x)\thinspace dx
$$

$h$ 는 $\mathbf 1_A$ 와 $\mathbf 1_B$ 의 [합성곱](convolution.md)이다. [Lᵖ 공간](lp-spaces.md)에서 평행이동이 연속이므로 $h$ 는 연속이고, [Fubini–Tonelli 정리](fubini-tonelli.md)로 $\int h=\lambda(A)\lambda(B)\gt 0$ 이다.

그래서 $h$ 는 어느 점에서 양수이고 그 점 근처에서도 양수다. $h(t)\gt 0$ 이면 $t\in A+B$ 다. $B=-A$ 로 두면 $h(t)=\lambda(A\cap(A+t))$ 이고, 직관 절의 $g$ 가 이 함수다.

## 국소 콤팩트 군

$G$ 가 국소 콤팩트 군이고 $\mu$ 가 [Haar 측도](haar-measure.md)일 때, $\mu(A)\gt 0$ 인 가측집합 $A$ 에 대해, $x,y\in A$ 로 만든 $xy^{-1}$ 을 모은 집합 $AA^{-1}$ 은 항등원의 근방을 포함한다. 증명은 위와 같다. 콤팩트 $K\subseteq A$ 와 열린 $U\supseteq K$ 를 $\mu(U)\lt 2\mu(K)$ 로 고르고, $K$ 를 옮겨도 $U$ 안에 머무는 항등원 근방을 잡는다. 이 판본은 A. Weil 이 Haar 측도의 이론에서 증명했다.

## Pettis 정리

측도 대신 [Baire 범주 정리](baire-category.md)의 범주로 같은 결론이 나온다. 집합 $A\subseteq\mathbb R$ 가 Baire 성질(property of Baire)을 가진다는 것은 $A$ 와 어떤 열린집합의 대칭차가 제1범주 집합이라는 뜻이다. **Pettis 정리(Pettis theorem)** 는 Baire 성질을 가진 제2범주 집합 $A$ 에 대해 $A-A$ 가 $0$ 의 근방을 포함한다는 정리다[^2].

길이가 양수이면서 제1범주인 집합도, 영집합이면서 제2범주인 집합도 있어서 두 정리의 가정은 서로 다르다. 영집합과 제1범주 집합이 어긋나는 모습은 [측도-범주 분해](measure-category-decomposition.md)에 있다.

# 활용

## Vitali 집합의 가측 부분집합

[Vitali 집합](vitali-set.md) $V$ 는 차가 유리수인 두 수 가운데 하나만 포함하므로 $V-V$ 는 $0$ 말고는 유리수를 포함하지 않는다. $V$ 의 가측 부분집합 $B$ 가 $\lambda(B)\gt 0$ 이면 $B-B\subseteq V-V$ 가 구간을 포함하고, 그 구간에는 $0$ 이 아닌 유리수가 있다. 그러므로 $V$ 의 가측 부분집합은 모두 영집합이다. $V$ 를 유리수만큼 옮긴 것들이 $\lbrack 0,1)$ 을 덮으므로 $V$ 자신은 영집합이 아니고, 따라서 가측이 아니다.

## 가측인 가법 함수

모든 $x,y$ 에 대해 $f(x+y)=f(x)+f(y)$ 를 만족하는 $f:\mathbb R\to\mathbb R$ 를 가법 함수(additive function)라 하고, 이 식을 [Cauchy 함수방정식](cauchy-functional-equation.md)이라 한다. [가측함수](measurable-functions.md)인 가법 함수는 $f(x)=f(1)x$ 꼴이다.

자연수 $m$ 마다 $\vert f(x)\vert\le m$ 인 $x$ 를 모은 집합을 $A_m$ 이라 하면, $\mathbb R$ 은 이 집합들의 합집합이므로 어떤 $A_m$ 의 측도가 양수다. Steinhaus 정리로 $A_m-A_m$ 이 $(-\delta,\delta)$ 를 포함하고, $f(x-y)=f(x)-f(y)$ 이므로 $(-\delta,\delta)$ 에서 $\vert f\vert\le 2m$ 이다. $\vert t\vert\lt\delta/k$ 이면 $f(t)=f(kt)/k$ 이고 $kt$ 가 $(-\delta,\delta)$ 안에 있으므로 $\vert f(t)\vert\le 2m/k$ 다. 그래서 $f$ 는 $0$ 에서 연속이고, 가법성으로 모든 점에서 연속이다. 유리수 $q$ 에서는 $f(q)=qf(1)$ 이므로 연속성으로 모든 실수에서 $f(x)=f(1)x$ 다.

[선택공리](axiom-of-choice.md)로 $\mathbb R$ 의 $\mathbb Q$ 벡터 공간 기저인 Hamel 기저(Hamel basis)를 잡으면 $f(x)=f(1)x$ 꼴이 아닌 가법 함수가 있다. 위 결론에 따라 그런 함수는 가측이 아니다.

## 가측 부분군

$\mathbb R$ 의 부분군 $H$ 가 가측이고 $\lambda(H)\gt 0$ 이면 $H-H=H$ 이므로 $H$ 가 $(-\delta,\delta)$ 를 포함한다. 모든 실수는 $(-\delta,\delta)$ 의 원소를 유한 번 더해 얻으므로 $H=\mathbb R$ 이다. 그러므로 $\mathbb R$ 의 진부분군은 비가측이거나 영집합이다. $\mathbb Q$ 와 $\mathbb Z+\sqrt2\mathbb Z$ 는 영집합인 경우다.

## 가측 준동형의 연속성

국소 콤팩트 군 판본을 가법 함수의 논증에 넣으면, 국소 콤팩트 군 $G$ 에서 가분(separable) 위상군 $H$ 로 가는 가측 준동형은 연속이다[^2]. 실수에서 원군으로 가는 가측 준동형이 $t\mapsto e^{2\pi i ct}$ 꼴이라는 것이 한 예다.

[^1]: H. Steinhaus, "Sur les distances des points dans les ensembles de mesure positive", Fundamenta Mathematicae 1 (1920), 93–104.
[^2]: B. J. Pettis, "On continuity and openness of homomorphisms in topological groups", Annals of Mathematics 52 (1950), 293–308.

# 연관 문서

## 선수지식

- [측도](measure.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #analysis #group_theory
