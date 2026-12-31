# End 와 coend

# 개요

**End** 와 **coend** 는 양쪽 변수에 같은 대상을 넣은 함자 $S(c,c)$ 의 값들을 모아 극한과 쌍대극한처럼 하나로 만드는 구성이다[^1]. 두 함자 $F,G\colon C\to D$ 사이의 [자연변환](natural-transformations.md)을 모으려 하면, 성분 $D(Fc,Gc)$ 가 대상 $c$ 를 두 번, 한 번은 $F$ 쪽에 한 번은 $G$ 쪽에 쓴다. 이 둘은 공변성이 반대여서 보통의 [극한과 쌍대극한](limits-colimits.md)으로는 모을 수 없다. End 는 두 자리를 하나로 묶어 극한을 잡고, 그 결과가 자연변환의 집합 $\int_c D(Fc,Gc)$ 다. Coend 는 같은 일을 쌍대극한으로 하며, 함자의 텐서곱과 Kan 확장의 공식이 coend 로 적힌다.

# 직관

대상이 둘이고 사상이 $f\colon 0\to 1$ 하나뿐인 범주 $C$ 와, $C$ 에서 집합의 범주로 가는 두 함자 $F,G$ 를 생각한다. 자연변환 $\alpha\colon F\Rightarrow G$ 는 함수 $\alpha\_0\colon F0\to G0$ 와 $\alpha\_1\colon F1\to G1$ 의 쌍으로, $Gf\circ\alpha\_0=\alpha\_1\circ Ff$ 를 만족해야 한다.

쌍 $(\alpha\_0,\alpha\_1)$ 은 곱 $\mathbf{Set}(F0,G0)\times\mathbf{Set}(F1,G1)$ 의 원소다. 조건 $Gf\circ\alpha\_0=\alpha\_1\circ Ff$ 의 양변은 둘 다 $\mathbf{Set}(F0,G1)$ 에 있다. 왼쪽은 $\alpha\_0$ 을 $G$ 쪽 자리에서 $f$ 로 밀었고, 오른쪽은 $\alpha\_1$ 을 $F$ 쪽 자리에서 $f$ 로 당겼다. 그러니 자연변환의 집합은 곱에서 두 방법으로 옮긴 값이 같은 원소만 남긴 부분집합이다.

이 계산에서 쓴 것은 두 변수 함수 $S(c,c')=\mathbf{Set}(Fc,Gc')$ 가 첫 변수에 반변, 둘째 변수에 공변이라는 것뿐이다. 그런 $S$ 마다 대각선 값 $S(c,c)$ 의 곱에서 같은 조건을 맞춘 부분이 end 다. 곱 대신 쌍대곱을 잡고 조건을 부분집합 대신 동치관계로 넣으면 coend 가 된다.

# 정의

$C$ 를 작은 [범주](category.md), $S\colon C^{\mathrm{op}}\times C\to\mathbf{Set}$ 을 함자라 한다. 사상 $f\colon c\to c'$ 에 대해 $S(c,f)\colon S(c,c)\to S(c,c')$ 은 둘째 자리에서 $f$ 로 미는 함수이고, $S(f,c')\colon S(c',c')\to S(c,c')$ 은 첫째 자리에서 $f$ 로 당기는 함수다.

집합 $X$ 에서 $S$ 로 가는 **wedge** 는 함수들의 모임 $w\_c\colon X\to S(c,c)$ 로서 모든 $f\colon c\to c'$ 에서 다음을 만족하는 것이다[^1].

$$
S(c,f)\circ w\_c=S(f,c')\circ w\_{c'}
$$

$S$ 의 end 는 끝 wedge, 곧 모든 wedge 가 유일한 함수를 거쳐 지나가는 wedge 이고 $\int\_c S(c,c)$ 로 쓴다[^1]. 집합에서는 곱 $\prod\_c S(c,c)$ 의 원소 $(x\_c)$ 가운데 모든 $f\colon c\to c'$ 에서 다음을 만족하는 것만 모은 등화자(equalizer)로 잡힌다[^1].

$$
S(c,f)(x\_c)=S(f,c')(x\_{c'})
$$

**Coend** 는 쌍대 개념이다. 함수 $\iota\_c\colon S(c,c)\to X$ 들이 모든 $f\colon c\to c'$ 에서 $\iota\_c\circ S(f,c)=\iota\_{c'}\circ S(c',f)$ 를 만족하면 cowedge 이고, 처음 cowedge 를 $\int^c S(c,c)$ 로 쓴다[^1]. 집합에서는 쌍대곱 $\coprod\_c S(c,c)$ 를 다음 관계가 생성하는 동치관계로 나눈 몫이다. $y\in S(c',c)$ 와 $f\colon c\to c'$ 마다

$$
S(f,c)(y)\sim S(c',f)(y)
$$

로 둔다. 왼쪽은 $S(c,c)$ 에, 오른쪽은 $S(c',c')$ 에 있다.

예를 들어 $C$ 가 사상이 항등뿐인 이산 범주이면 조건이 모두 자명하다. End 는 곱 $\prod\_c S(c,c)$ 이고 coend 는 쌍대곱 $\coprod\_c S(c,c)$ 다. 직관 절의 범주 $0\to 1$ 에서 $S(c,c')=\mathbf{Set}(Fc,Gc')$ 로 두면, 항등 사상의 조건은 자명하고 $f$ 의 조건이 $Gf\circ x\_0=x\_1\circ Ff$ 이므로 end 는 자연변환의 집합이다.

# 성질

## 자연변환은 end 다

함자 $F,G\colon C\to D$ 에 대해 $S(c,c')=D(Fc,Gc')$ 로 두면 다음이 성립한다[^1].

$$
\mathrm{Nat}(F,G)\cong\int\_c D(Fc,Gc)
$$

$f\colon c\to c'$ 에서 $S(c,f)(x\_c)=Gf\circ x\_c$ 이고 $S(f,c')(x\_{c'})=x\_{c'}\circ Ff$ 이므로, end 의 조건이 정확히 자연성 조건이다.

## 함자의 텐서곱

$F\colon C\to\mathbf{Set}$ 과 $G\colon C^{\mathrm{op}}\to\mathbf{Set}$ 의 텐서곱을 coend 로 다음과 같이 정의한다[^1].

$$
F\boxtimes G=\int^c Fc\times Gc
$$

모노이드(monoid) $M$ 을 대상 하나인 범주로 보면 $F$ 는 왼쪽 $M$ 작용을 가진 집합 $A$ 이고 $G$ 는 오른쪽 작용을 가진 집합 $B$ 다. Coend 의 관계는 $(b\cdot m,a)\sim(b,m\cdot a)$ 가 되어, $F\boxtimes G$ 는 $B\times A$ 에서 $m$ 을 한쪽에서 다른 쪽으로 옮긴 쌍을 같다고 본 몫이다. 환 위의 가군에서 같은 구성을 하면 보통의 [텐서곱](tensor-products.md)이 나온다[^1].

$M$ 이 위수 $2$ 인 군 $\lbrace 1,s\rbrace$ 이고 $A=\lbrace a,b\rbrace$ 에서 $s$ 가 $a$ 와 $b$ 를 바꾸며, $B=\lbrace p\rbrace$ 에 $M$ 이 자명하게 작용한다고 하자. $(p,a)=(p\cdot s,a)\sim(p,s\cdot a)=(p,b)$ 이므로 몫은 원소 하나다. 오른쪽 성분이 한 점이면 $F\boxtimes G$ 는 $A$ 의 궤도 집합이다.

## co-Yoneda 보조정리

전층 $K\colon C^{\mathrm{op}}\to\mathbf{Set}$ 은 다음 coend 와 동형이다[^1].

$$
K\cong\int^c Kc\times C(-,c)
$$

대상 $d$ 에서 오른쪽은 쌍 $(k,g)$, 곧 $k\in Kc$ 와 $g\colon d\to c$ 를 동치관계로 나눈 것이다. Coend 의 관계는 $f\colon c\to c'$, $k\in Kc'$, $g\colon d\to c$ 마다 $(K(f)(k),g)\sim(k,f\circ g)$ 다. 쌍 $(k,g)$ 에 이 관계를 $f=g\colon d\to c$ 와 둘째 성분 $\mathrm{id}\_d$ 로 쓰면 $(K(g)(k),\mathrm{id}\_d)\sim(k,g)$ 이므로, 모든 동치류는 $(k',\mathrm{id}\_d)$ 꼴의 대표를 갖는다. 함수 $(k,g)\mapsto K(g)(k)$ 는 관계를 지키고 이 대표에서 $k'$ 을 돌려주므로 동형이다. [Yoneda lemma](yoneda-lemma.md)는 $Kd$ 를 자연변환 $C(-,d)\Rightarrow K$ 의 집합으로 읽는다. 이 공식은 한 걸음 더 나가 $K$ 자체를 표현 가능 함자 $C(-,c)$ 들을 붙여 만든 것으로 적는다.

## Kan 확장의 공식

함자 $F\colon C\to D$ 를 따라 $G\colon C\to E$ 를 늘린 [Kan 확장](kan-extensions.md)은 점별 확장일 때 다음과 같다[^1].

$$
\begin{aligned}
\mathrm{Lan}\_F G&\cong\int^c D(Fc,-)\otimes Gc\cr
\mathrm{Ran}\_F G&\cong\int\_c D(-,Fc)\pitchfork Gc
\end{aligned}
$$

$\otimes$ 는 집합과 대상의 copower 로, $X\otimes e$ 는 $e$ 를 $X$ 의 원소 수만큼 쌍대곱한 것이다. $\pitchfork$ 는 쌍대인 power 다. $E=\mathbf{Set}$ 이면 $D$ 의 대상 $d$ 에서 $\mathrm{Lan}\_F G(d)$ 는 쌍 $(u,y)$, 곧 $u\colon Fc\to d$ 와 $y\in Gc$ 를 모아, $u\colon Fc'\to d$, $y\in Gc$, $f\colon c\to c'$ 마다 $(u\circ Ff,y)$ 와 $(u,Gf(y))$ 를 같게 본 몫이다.

## Fubini 규칙

변수가 둘인 함자 $F\colon C^{\mathrm{op}}\times C\times E^{\mathrm{op}}\times E\to\mathbf{Set}$ 의 end 는 한 변수씩 차례로 잡아도 같다[^1].

$$
\int\_{(c,e)}F(c,c,e,e)\cong\int\_e\int\_c F(c,c,e,e)\cong\int\_c\int\_e F(c,c,e,e)
$$

Coend 도 같다[^1]. 그래서 end 와 coend 가 겹친 식은 적분처럼 순서를 바꿔 계산하고, co-Yoneda 보조정리로 변수 하나씩 지운다.

# 활용

- 기하학적 실현. [단순 집합](simplicial-sets.md) $X$ 의 기하학적 실현은 $[n]$ 마다 $X\_n$ 과 표준 단체 $\Delta^n$ 의 곱을 잡은 함자의 coend 다[^2]. $X\_n$ 의 각 원소마다 $\Delta^n$ 을 하나 놓고, 면과 퇴화 사상이 가리키는 대로 붙인다.
- 가군의 텐서곱과 [Morita 동치](morita-equivalence.md). 환을 대상 하나인 가법 범주로 보면 가군은 가법 함자이고 텐서곱이 coend 다. 두 범주 사이의 쌍가군(bimodule)이 가법 함자 $C^{\mathrm{op}}\times D\to\mathbf{Ab}$ 이고, 쌍가군의 합성이 coend 로 적힌다.
- Enriched 범주. [Enriched 범주](enriched-categories.md)에서 hom 이 집합이 아니면 자연변환을 성분의 곱에서 고를 수 없다. End 는 곱과 등화자만 쓰므로 hom 대상의 범주가 완비이면 그대로 정의되고, enriched 함자 사이의 자연변환이 end 로 적힌다[^3].

[^1]: F. Loregian, *Coend calculus*, arXiv:1501.02503. 정의 1.1.4, 1.1.6, 식 (1.27), 정리 1.3.1, 1.4.1, 명제 2.2.1, 2.3.6, 머리말.
[^2]: Wikipedia, End (category theory), https://en.wikipedia.org/wiki/End_(category_theory)
[^3]: nLab, end, https://ncatlab.org/nlab/show/end

# 연관 문서

## 선수지식

- [자연변환](natural-transformations.md)
- [극한과 쌍대극한](limits-colimits.md)

## 더 알아보기

- [Day 합성곱](day-convolution.md)

#category_theory #algebra #algebraic_topology
