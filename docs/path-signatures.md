# 경로 서명

# 개요

**경로 서명(path signature)** 은 경로의 모든 단의 반복 적분을 모은 수열이다. 평면에서 원점을 떠나 $(1,1)$ 에 닿는 두 경로가 있고, 하나는 오른쪽으로 먼저 가고 다른 하나는 위로 먼저 간다. 시작점과 끝점의 차이만 보면 두 경로가 같아서 순서를 가를 수 없다. 경로 서명은 차이에 더해 2단, 3단 반복 적분까지 적어 순서의 정보를 담고, 그 값들의 일차결합으로 경로의 함수를 근사한다.

# 직관

두 경로 $\gamma_1$ 과 $\gamma_2$ 를 본다. $\gamma_1$ 은 $(0,0)$ 에서 $(1,0)$ 으로 간 뒤 $(1,1)$ 로 가고, $\gamma_2$ 는 $(0,0)$ 에서 $(0,1)$ 로 간 뒤 $(1,1)$ 로 간다. 두 경로 모두 좌표의 증가량이 $x^1$ 쪽 $1$, $x^2$ 쪽 $1$ 이다.

순서를 담는 양으로 $\int x^1\thinspace dx^2$ 를 계산한다. $\gamma_1$ 에서는 $x^2$ 가 움직이는 둘째 구간에서 $x^1=1$ 이므로 값이 $1$ 이다. $\gamma_2$ 에서는 $x^2$ 가 움직이는 첫 구간에서 $x^1=0$ 이므로 값이 $0$ 이다. 같은 방법으로 $\int x^2\thinspace dx^1$ 은 $\gamma_1$ 에서 $0$, $\gamma_2$ 에서 $1$ 이다.

두 수의 차의 절반은 경로와 시작점과 끝점을 잇는 선분이 둘러싼 부호 붙은 넓이이고, $\gamma_1$ 에서 $\tfrac12$, $\gamma_2$ 에서 $-\tfrac12$ 다. 증가량으로 가를 수 없던 순서가 2단 반복 적분에서 갈린다. 단을 더 올리면 세 번, 네 번 꺾이는 순서도 갈린다.

# 정의

## 텐서 대수

$\mathbb R^d$ 의 기저를 $e_1,\dots,e_d$ 라 하자. [텐서곱](tensor-products.md)의 거듭제곱 $(\mathbb R^d)^{\otimes k}$ 의 형식적 합을 모은 공간 $T((\mathbb R^d))$ 를 텐서 대수(tensor algebra)라 한다. 원소는 $a=(a_0,a_1,a_2,\dots)$ 이고 $a_k\in(\mathbb R^d)^{\otimes k}$ 다. 곱 $c=a\otimes b$ 의 $n$ 단 성분은 단수의 합이 $n$ 이 되는 쌍을 모두 곱해 더한 것이다.

$$
c_n=\sum_{k=0}^na_k\otimes b_{n-k}
$$

다항식의 곱에서 차수가 $n$ 인 항을 모으는 것과 같은 규칙이다. 다만 $a_k\otimes b_{n-k}$ 와 $b_{n-k}\otimes a_k$ 는 다르므로 곱의 순서가 남는다.

## 서명

유계변동 경로 $X:\lbrack s,t\rbrack\to\mathbb R^d$ 의 **서명(signature)** 은 $S_{s,t}(X)=(1,S^1,S^2,\dots)$ 이고, $k$ 단 성분은 다음 반복 적분이다.

$$
S^k=\int_{s\lt u_1\lt\dots\lt u_k\lt t}dX_{u_1}\otimes\dots\otimes dX_{u_k}
$$

적분은 [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md)이다. 성분으로 쓰면 첨자열 $I=(i_1,\dots,i_k)$ 마다 수 $S^I$ 가 하나 있다.

$$
S^I=\int_{s\lt u_1\lt\dots\lt u_k\lt t}dX_{u_1}^{i_1}\cdots dX_{u_k}^{i_k}
$$

$S^1$ 은 증가량 $X_t-X_s$ 이다. 2단 성분 $S^{(i,j)}$ 는 [거친 경로](rough-paths.md) 문서의 반복 적분 $\mathbb X_{s,t}^{ij}$ 와 같다. 그 문서는 적분 안에서 $X_r-X_s$ 를 쓰고, 이 문서의 2단 적분도 바깥 적분 변수가 $s$ 에서 시작하므로 같은 값이 된다.

직관 절의 $\gamma_1$ 에서 2단 성분을 계산하면 다음과 같다. $S^{(1,2)}$ 는 $x^2$ 가 움직이는 동안 그때까지 쌓인 $x^1$ 의 증가량을 적분한 값이므로 $1$ 이다. $S^{(2,1)}$ 은 $x^1$ 이 움직이는 동안 쌓인 $x^2$ 의 증가량이 $0$ 이므로 $0$ 이다.

# 성질

## Chen 정리

정리. $s\lt u\lt t$ 이면 다음이 성립한다[^1].

$$
S_{s,t}(X)=S_{s,u}(X)\otimes S_{u,t}(X)
$$

경로를 이어 붙이면 서명은 곱해진다. 직선 조각 하나의 서명은 증가량 $v$ 에 대해 다음과 같다.

$$
\exp(v)=\Bigl(1,\thinspace v,\thinspace\frac{v^{\otimes 2}}{2!},\thinspace\frac{v^{\otimes 3}}{3!},\dots\Bigr)
$$

직선 위에서는 $dX_u=v\thinspace du/(t-s)$ 이므로, $k$ 단 반복 적분은 $v^{\otimes k}$ 에 $k$ 차원 단체의 부피 $1/k!$ 을 곱한 값이 된다. 그래서 꺾은선의 서명은 조각마다의 지수를 곱해 계산한다.

$\gamma_1$ 의 서명은 $\exp(e_1)\otimes\exp(e_2)$ 이다. 곱의 규칙으로 2단 성분을 모으면, 앞의 2단과 뒤의 0단, 앞의 1단과 뒤의 1단, 앞의 0단과 뒤의 2단을 곱한 세 항의 합이다.

$$
\frac{e_1^{\otimes2}}{2}+e_1\otimes e_2+\frac{e_2^{\otimes2}}{2}
$$

$\gamma_2$ 의 서명 $\exp(e_2)\otimes\exp(e_1)$ 은 가운데 항이 $e_2\otimes e_1$ 로 바뀐다. 두 경로가 이 항에서 갈린다.

## 섞기 곱 항등식

정리. 두 첨자열 $I,J$ 에 대해 $S^IS^J=\sum_KS^K$ 다. 합은 $I$ 와 $J$ 를 각자의 순서를 지키며 섞은 모든 열 $K$ 에 대해 취한다[^2].

$I=(1)$, $J=(2)$ 이면 섞은 열은 $(1,2)$ 와 $(2,1)$ 이므로 $S^1S^2=S^{(1,2)}+S^{(2,1)}$ 이다. $\gamma_1$ 에서 $1\cdot 1=1+0$ 이다. 서명 성분의 곱이 다시 성분의 일차결합이므로, 서명의 일차 함수 전체는 곱에 닫혀 있다.

## 크기와 유일성

$X$ 의 길이가 $L$ 이면 $\vert S^k\vert\le L^k/k!$ 이다. $k$ 단 반복 적분의 영역이 $k$ 차원 단체이고 그 부피가 $1/k!$ 이기 때문이다. 높은 단의 성분은 빠르게 작아지므로 몇 단에서 잘라 쓴다.

정리. 두 유계변동 경로의 서명이 같을 필요충분조건은 두 경로가 나무꼴 동치(tree-like equivalence), 곧 한 경로에서 왔던 길을 그대로 되돌아가는 부분을 지우고 다시 매개화하면 다른 경로가 되는 것이다[^3].

시간 좌표 $t$ 를 경로의 한 성분으로 덧붙이면 되돌아가는 부분이 없으므로, 그런 경로는 서명으로 매개화까지 정해진다.

## 보편 근사

경로들의 콤팩트 집합 위의 연속함수는 서명 성분의 일차결합으로 고르게 근사된다. 섞기 곱 항등식으로 일차결합 전체가 곱에 닫힌 대수가 되고, 시간 성분을 덧붙인 서명이 경로를 가르므로 [Stone–Weierstrass 정리](stone-weierstrass.md)가 적용된다.

# 활용

- 시계열 분류. 손글씨 획, 센서 신호, 가격 경로를 몇 단에서 자른 서명으로 바꾸어 선형 모형이나 신경망의 입력으로 쓴다. 보편 근사 성질이 이 특징량이 충분하다는 근거다.
- 거친 미분방정식의 수치 해법. 짧은 구간마다 경로를 서명의 앞 몇 단으로 요약하고, 해의 Taylor 전개에 그 성분을 넣어 한 걸음씩 푼다.
- 확률해석. 반복 적분을 Stratonovich 적분으로 정하면 [Brown 운동](brownian-motion.md)의 시각 $1$ 까지의 기대 서명은 $\exp(\tfrac12\sum_ie_i\otimes e_i)$ 이고, 확률과정의 분포를 기대 서명으로 다루는 방법이 이 계산에서 시작한다.

[^1]: K.-T. Chen, "Integration of paths, geometric invariants and a generalized Baker–Hausdorff formula", *Annals of Mathematics* 65 (1957), 163–178.
[^2]: R. Ree, "Lie elements and an algebra associated with shuffles", *Annals of Mathematics* 68 (1958), 210–220.
[^3]: B. Hambly, T. Lyons, "Uniqueness for the signature of a path of bounded variation and the reduced path group", *Annals of Mathematics* 171 (2010), 109–167.

# 연관 문서

## 선수지식

- [거친 경로](rough-paths.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #machine_learning #algebra
