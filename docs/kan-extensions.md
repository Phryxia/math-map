# Kan 확장

# 개요

**Kan 확장(Kan extension)** 은 [함자](functors.md) $K:\mathcal C\to\mathcal D$ 와 함자 $F:\mathcal C\to\mathcal E$ 가 주어졌을 때, $F$ 를 $K$ 를 따라 $\mathcal D$ 전체에서 정의된 함자로 넓히는 가장 좋은 방법이다. 정수에서만 값이 정해진 증가 수열을 실수 전체의 증가 함수로 넓히려 하면 넓히는 방법이 끝없이 많다. Kan 확장은 그 가운데 아래에서 가장 꼭 맞는 것과 위에서 가장 꼭 맞는 것을 보편성질로 골라 준다. [극한과 쌍대극한](limits-colimits.md)과 [수반](adjunctions.md)도 이 틀의 특수한 경우로 다시 적힌다.

# 직관

정수의 순서 $\mathbb Z$ 와 실수의 순서 $\mathbb R$ 를 [범주](category.md)로 본다. 대상은 수이고, $m\le n$ 일 때만 $m$ 에서 $n$ 으로 가는 사상이 하나 있다. 이런 범주 사이의 함자는 증가 함수이고, 두 증가 함수 $g$, $h$ 사이의 자연변환 $g\Rightarrow h$ 는 모든 점에서 $g(x)\le h(x)$ 라는 사실 하나다. 이 읽는 법은 수반 문서의 [부분순서](partial-orders.md) 절과 같다.

$K:\mathbb Z\to\mathbb R$ 를 포함 함수, $f:\mathbb Z\to\mathbb R$ 를 증가 수열 $f(n)=n^3$ 이라 하자. $f$ 를 넓힌 증가 함수 $g:\mathbb R\to\mathbb R$ 는 정수에서 $f$ 와 같아야 하지만 그 사이의 값은 자유롭다. $x=1.5$ 에서 $g$ 가 증가하려면 다음이 필요하다.

$$
1=f(1)=g(1)\le g(1.5)\le g(2)=f(2)=8
$$

그래서 $g(1.5)$ 로 가능한 가장 작은 값은 $f(\lfloor 1.5\rfloor)=1$ 이고 가장 큰 값은 $f(\lceil 1.5\rceil)=8$ 이다. 실수 함수 $x^3$ 은 $1.5^3=3.375$ 를 주어 그 사이에 있다.

가장 작은 쪽을 모든 점에서 모으면 $L(x)=f(\lfloor x\rfloor)$ 이다. $L$ 은 증가 함수이고 정수에서 $f$ 와 같다. 정수에서 $f$ 이상인 증가 함수 $g$ 가 있으면 $g(x)\ge g(\lfloor x\rfloor)\ge f(\lfloor x\rfloor)=L(x)$ 이므로 $L\le g$ 다. $L$ 이 $f$ 의 왼쪽 Kan 확장이다. 같은 논법으로 $R(x)=f(\lceil x\rceil)$ 은 정수에서 $f$ 이하인 증가 함수 가운데 가장 큰 것이고, $f$ 의 오른쪽 Kan 확장이다.

일반 범주에서는 정수에서 $f$ 이상이라는 조건이 자연변환 $F\Rightarrow G\circ K$ 로 바뀐다. 가장 작다는 조건은 그런 자연변환이 모두 하나를 거쳐 유일하게 갈라진다는 보편성질로 바뀐다.

# 정의

## 왼쪽 Kan 확장

함자 $K:\mathcal C\to\mathcal D$ 와 $F:\mathcal C\to\mathcal E$ 가 주어졌다고 하자. $F$ 의 $K$ 를 따른 **왼쪽 Kan 확장(left Kan extension)** 은 함자 $\mathrm{Lan}\_K F:\mathcal D\to\mathcal E$ 와 다음 [자연변환](natural-transformations.md)의 쌍이다[^1].

$$
\eta : F\Rightarrow \mathrm{Lan}\_K F\circ K
$$

이 쌍은 보편적이어야 한다. 임의의 함자 $G:\mathcal D\to\mathcal E$ 와 자연변환 $\gamma:F\Rightarrow G\circ K$ 에 대해, 다음을 만족하는 자연변환 $\alpha:\mathrm{Lan}\_K F\Rightarrow G$ 가 유일하게 있다.

$$
\gamma=\alpha K\cdot\eta
$$

여기서 $\alpha K$ 는 성분이 $\alpha\_{Kc}$ 인 자연변환 $\mathrm{Lan}\_K F\circ K\Rightarrow G\circ K$ 이고, $\cdot$ 은 성분별 합성이다.

## 오른쪽 Kan 확장

$F$ 의 $K$ 를 따른 **오른쪽 Kan 확장(right Kan extension)** 은 함자 $\mathrm{Ran}\_K F:\mathcal D\to\mathcal E$ 와 자연변환 $\epsilon:\mathrm{Ran}\_K F\circ K\Rightarrow F$ 의 쌍이다. 임의의 $H:\mathcal D\to\mathcal E$ 와 $\delta:H\circ K\Rightarrow F$ 에 대해 $\delta=\epsilon\cdot\beta K$ 를 만족하는 $\beta:H\Rightarrow\mathrm{Ran}\_K F$ 가 유일하게 있어야 한다[^1].

## 예

직관의 $K:\mathbb Z\to\mathbb R$, $f(n)=n^3$ 에서 조건을 하나씩 확인한다.

- 함자: $L(x)=f(\lfloor x\rfloor)$ 은 $x\le y$ 이면 $\lfloor x\rfloor\le\lfloor y\rfloor$ 이므로 증가 함수다.
- 자연변환 $\eta$: 정수 $n$ 에서 $L(n)=f(n)$ 이므로 $f(n)\le L(n)$ 이 성립한다.
- 보편성: 순서 범주에서 자연변환은 많아야 하나라서 유일성은 저절로 성립한다. 남는 것은 존재, 곧 정수에서 $f\le g$ 인 증가 함수 $g$ 에 대해 $L\le g$ 인 것이고, 직관 절에서 확인했다.

$x=1.5$ 에서 $L(1.5)=1$, $R(1.5)=8$ 로 두 확장이 다르다. Kan 확장은 원래 $F$ 의 값을 바꾸지 않는 경우가 많지만, 정의는 그것을 요구하지 않는다. 아래 성질 절에서 $K$ 가 충실충만이면 바뀌지 않는다는 것을 본다.

# 성질

## 점별 공식

$d$ 가 $\mathcal D$ 의 대상일 때 **comma 범주(comma category)** $(K\downarrow d)$ 의 대상은 $\mathcal C$ 의 대상 $c$ 와 사상 $f:Kc\to d$ 의 쌍 $(c,f)$ 이다. $(c,f)$ 에서 $(c',f')$ 로 가는 사상은 $f'\circ Ku=f$ 를 만족하는 $u:c\to c'$ 이다. $(c,f)\mapsto c$ 는 함자 $(K\downarrow d)\to\mathcal C$ 다. $(d\downarrow K)$ 는 사상 $d\to Kc$ 로 같은 방식으로 만든다.

$\mathcal E$ 에 필요한 쌍대극한이 있으면 왼쪽 Kan 확장은 각 점에서 다음 공식으로 주어진다[^1].

$$
\mathrm{Lan}\_K F(d)=\mathop{\mathrm{colim}}\big((K\downarrow d)\to\mathcal C\xrightarrow{\thinspace F\thinspace}\mathcal E\big)
$$

쌍대로 극한이 있으면 다음이 성립한다.

$$
\mathrm{Ran}\_K F(d)=\lim\big((d\downarrow K)\to\mathcal C\xrightarrow{\thinspace F\thinspace}\mathcal E\big)
$$

직관의 예에서 $(K\downarrow x)$ 는 $n\le x$ 인 정수들의 순서이고, 그 위의 $f$ 의 쌍대극한은 상한 $\sup\_{n\le x}f(n)=f(\lfloor x\rfloor)$ 이다. 공식이 직관 절에서 손으로 찾은 $L$ 을 다시 준다.

이 공식으로 계산한 Kan 확장을 **점별 Kan 확장(pointwise Kan extension)** 이라 한다.

## 극한과 쌍대극한

$\mathbf 1$ 을 대상 하나와 항등사상 하나뿐인 범주, $K:\mathcal C\to\mathbf 1$ 을 유일한 함자라 하자. $\mathbf 1\to\mathcal E$ 인 함자는 $\mathcal E$ 의 대상 $e$ 하나이고, 자연변환 $F\Rightarrow e\circ K$ 는 $F$ 에서 $e$ 로 가는 쌍대뿔이다. 그래서 $\mathrm{Lan}\_K F$ 의 값은 $F$ 의 쌍대극한이고, $\mathrm{Ran}\_K F$ 의 값은 $F$ 의 극한이다[^1]. 점별 공식에서 보면 $(K\downarrow\ast)$ 가 $\mathcal C$ 와 같아 공식이 그대로 $\mathop{\mathrm{colim}}F$ 가 된다.

## 충실충만 함자를 따른 확장

$K$ 가 충실충만(fully faithful)이면 점별 Kan 확장은 $\mathcal C$ 위에서 $F$ 를 바꾸지 않는다. $\epsilon:\mathrm{Ran}\_K F\circ K\Rightarrow F$ 가 동형이다[^1].

점별 공식으로 이유를 본다. $(K\downarrow Kc)$ 에서 $(c,1\_{Kc})$ 는 끝 대상(terminal object)이다. 대상 $(c',f)$ 의 $f:Kc'\to Kc$ 는 $K$ 가 충실충만이므로 유일한 $u:c'\to c$ 의 상 $Ku$ 이고, 이 $u$ 가 $(c',f)$ 에서 $(c,1\_{Kc})$ 로 가는 유일한 사상이기 때문이다. 끝 대상이 있는 그림의 쌍대극한은 그 끝 대상에서의 값이므로 $\mathrm{Lan}\_K F(Kc)=Fc$ 이고, $\eta$ 가 동형이다. 오른쪽은 $(Kc\downarrow K)$ 의 시작 대상 $(c,1\_{Kc})$ 로 같은 논법을 쓴다.

직관의 포함 $\mathbb Z\to\mathbb R$ 도 충실충만이고, 그래서 $L$ 과 $R$ 이 정수에서 $f$ 와 같았다.

## 앞에 합성하기의 수반

함자 $K:\mathcal C\to\mathcal D$ 에 대해 $G\mapsto G\circ K$ 는 함자 범주 사이의 함자 $\mathcal E^{\mathcal D}\to\mathcal E^{\mathcal C}$ 다. 모든 $F$ 에 대해 Kan 확장이 있으면 $\mathrm{Lan}\_K$ 는 이 함자의 왼쪽 수반이고, $\mathrm{Ran}\_K$ 는 오른쪽 수반이다[^1]. 왼쪽 Kan 확장의 보편성질을 hom 집합으로 적으면 다음 전단사가 되고, 이것이 수반의 정의다.

$$
\mathrm{Nat}(\mathrm{Lan}\_K F,G)\cong\mathrm{Nat}(F,G\circ K)
$$

## 수반은 Kan 확장이다

$F:\mathcal C\to\mathcal D$ 가 $G:\mathcal D\to\mathcal C$ 의 왼쪽 수반이고 단위가 $\eta:1\_{\mathcal C}\Rightarrow GF$, 쌍대단위가 $\varepsilon:FG\Rightarrow 1\_{\mathcal D}$ 라 하자. 그러면 $(G,\eta)$ 는 항등함자 $1\_{\mathcal C}$ 의 $F$ 를 따른 왼쪽 Kan 확장이다.

함자 $H:\mathcal D\to\mathcal C$ 와 $\gamma:1\_{\mathcal C}\Rightarrow HF$ 가 주어졌다고 하자. $\alpha\_d=H\varepsilon\_d\circ\gamma\_{Gd}$ 로 두면 $\alpha:G\Rightarrow H$ 이고, 다음 계산이 $\alpha F\cdot\eta=\gamma$ 를 보인다.

$$
\begin{aligned}
\alpha\_{Fc}\circ\eta\_c &= H\varepsilon\_{Fc}\circ\gamma\_{GFc}\circ\eta\_c\cr
&= H\varepsilon\_{Fc}\circ HF\eta\_c\circ\gamma\_c\cr
&= H(\varepsilon\_{Fc}\circ F\eta\_c)\circ\gamma\_c = \gamma\_c
\end{aligned}
$$

둘째 줄은 $\gamma$ 의 자연성이고, 셋째 줄의 마지막 등호는 수반 문서의 삼각항등식이다. 유일성도 같은 재료로 나온다. 조건을 만족하는 $\alpha$ 가 있으면 삼각항등식 $G\varepsilon\_d\circ\eta\_{Gd}=1\_{Gd}$ 와 $\alpha$ 의 자연성으로 다음이 나와 $\alpha$ 가 위의 식으로 정해진다.

$$
\alpha\_d=\alpha\_d\circ G\varepsilon\_d\circ\eta\_{Gd}=H\varepsilon\_d\circ\alpha\_{FGd}\circ\eta\_{Gd}=H\varepsilon\_d\circ\gamma\_{Gd}
$$

# 활용

- 극한과 수반을 한 틀로 다룬다. 둘 다 Kan 확장의 특수한 경우이므로, 점별 공식이 극한이 있는 범주에서 수반을 만드는 계산 수단이 된다.
- 순서 사이의 증가 함수를 넓힌다. 직관의 바닥 함수와 천장 함수가 그 예이고, 순서 범주에서는 Kan 확장이 가장 작은 위쪽 확장과 가장 큰 아래쪽 확장이 된다.
- [군의 표현](group-representations.md)을 올린다. 군을 대상 하나인 범주로 보면 부분군 $H\le G$ 의 포함은 함자이고, $H$ 의 표현은 $H$ 에서 [벡터 공간](vector-spaces.md)의 범주로 가는 함자다. 이것의 포함을 따른 왼쪽 Kan 확장이 [유도 표현](induced-representations.md)이다.

[^1]: M. C. Lehner, All Concepts are Kan Extensions: Kan Extensions as the Most Universal of the Universal Constructions, Harvard College 학부 논문, 2014. 정의 2.1, 2.2, 예 2.4, 정리 2.6, 정리 3.1 과 식 (3.7), 따름정리 3.11. https://www.math.harvard.edu/media/lehner.pdf

# 연관 문서

## 선수지식

- [극한과 쌍대극한](limits-colimits.md)
- [수반](adjunctions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #order_theory #algebra
