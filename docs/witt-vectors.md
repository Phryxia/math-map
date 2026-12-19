# Witt 벡터

# 개요

**Witt 벡터(Witt vector)** 는 표수 $p$ 인 환의 원소들을 자릿수로 늘어놓아 표수 $0$ 인 환을 만드는 구성이다. $7$ 진법에서 정수의 자릿수는 $0$ 부터 $6$ 까지, 곧 $7$ 로 나눈 나머지들이지만 덧셈을 하면 자리올림이 생긴다. 나머지들의 체 $\mathbb F_7$ 에서만 계산하면 $3+5=1$ 이고 자리올림의 정보는 사라진다. Witt 벡터는 자리올림을 자릿수들의 다항식으로 적어, 나머지들만으로 $7$ 진 정수 전체를 다시 만든다.

# 직관

표수 $p$ 체 $K$ 에서 [Artin–Schreier 이론](artin-schreier-theory.md)은 차수 $p$ 순환확대를 $\wp(y)=y^p-y$ 의 상으로 나눈 몫 $K/\wp(K)$ 로 분류한다. 차수 $p^2$ 순환확대를 같은 방식으로 분류하려고 쌍 $(a_0,a_1)$ 을 성분별로 더해 보면, 그 덧셈이 $\mathbb Z/p\times\mathbb Z/p$ 의 덧셈이므로 $\mathbb Z/p^2$ 가 나오지 않는다.

$\mathbb Z/p^2$ 의 덧셈에는 자리올림이 있다. $a_0+a_1p$ 와 $b_0+b_1p$ 를 더하면 첫 자리의 합 $a_0+b_0$ 가 $p$ 를 넘을 때 둘째 자리로 $1$ 이 올라간다. 올라가는 양은 $a_0+b_0$ 에서 $p$ 로 나눈 나머지를 뺀 뒤 $p$ 로 나눈 값이라 $p$ 로 나누는 계산을 포함하고, 표수 $p$ 체에서는 $p$ 로 나눌 수 없다.

$p$ 제곱을 넣으면 나눗셈이 사라진다. 정수 $a_0,b_0$ 에 대해 다음 식을 본다.

$$
a_0^p + b_0^p - (a_0+b_0)^p
$$

각 항은 이항계수 $\binom{p}{k}$ 를 갖고, $0\lt k\lt p$ 에서 $p\mid\binom{p}{k}$ 이므로 이 식은 $p$ 로 나누어진다. 그 몫인 다음 식은 정수계수 다항식이고, 계수를 표수 $p$ 로 보내도 뜻이 남는다.

$$
c(a_0,b_0) = \frac{a_0^p+b_0^p-(a_0+b_0)^p}{p}
$$

그러므로 쌍의 덧셈을 다음 식으로 정의한다.

$$
(a_0,a_1)+(b_0,b_1) = (a_0+b_0,\thinspace a_1+b_1+c(a_0,b_0))
$$

둘째 성분에 들어간 $c$ 가 자리올림이고, 이 덧셈이 $\mathbb Z/p^2$ 의 덧셈을 표수 $p$ 의 연산만으로 쓴 것이다. 길이를 $m$ 으로 늘리면 같은 꼴의 다항식이 성분마다 하나씩 나온다.

# 정의

## 고스트 성분

가환환 $A$ 와 열 $a=(a_0,a_1,\dots)\in A^{\mathbb N}$ 에 대해 $a$ 의 $n$ 번째 **고스트 성분(ghost component)** 은 다음 값이다. 합은 $i=0,\dots,n$ 에 걸친다.

$$
w_n(a) = \sum p^i a_i^{p^{n-i}}
$$

$w_0(a)=a_0$ 이고 $w_1(a)=a_0^p+pa_1$ 이다. $p=2$, $a=(1,1,0,\dots)$ 이면 $w_0(a)=1$, $w_1(a)=1+2=3$ 이다.

## Witt 벡터 환

$S_n, P_n \in\mathbb Z\lbrack a_0,\dots,a_n,b_0,\dots,b_n\rbrack$ 을 모든 $n$ 에서 다음 두 등식을 만족하는 정수계수 다항식이라 한다. 이런 다항식족이 존재하고 유일하다는 것은 성질 절에서 다룬다.

$$
\begin{gathered}
w_n(S(a,b)) = w_n(a)+w_n(b)\cr
w_n(P(a,b)) = w_n(a)\thinspace w_n(b)
\end{gathered}
$$

**Witt 벡터 환(ring of Witt vectors)** $W(A)$ 는 $A^{\mathbb N}$ 에 $a+b = S(a,b)$ 와 $a\thinspace b = P(a,b)$ 를 준 환이다. 영원소는 $(0,0,\dots)$ 이고 단위원은 $(1,0,0,\dots)$ 다. $S_0=a_0+b_0$ 이고 $S_1 = a_1+b_1+c(a_0,b_0)$ 로 직관 절의 자리올림 덧셈과 같다.

$A=\mathbb F_2$ 에서 $(1,0,\dots)+(1,0,\dots)$ 을 계산한다. $c(1,1)=(1+1-2^2)/2=-1$ 이 $\mathbb F_2$ 에서 $1$ 이므로 합은 $(0,1,\dots)$ 이다. 정수에서 $1+1=2=0+1\cdot 2$ 인 것과 같은 자리올림이다.

$A$ 가 표수 $p$ 여도 $W(A)$ 는 표수 $p$ 가 아니다. $\mathbb F_p$ 에서 $p\cdot(1,0,0,\dots)$ 를 계산하면 $(0,1,0,\dots)$ 이 나오고 영이 아니다.

## 절단 Witt 벡터

**절단 Witt 벡터(truncated Witt vectors)** 환 $W_m(A)$ 는 성분을 $a_0,\dots,a_{m-1}$ 로 끊고 같은 다항식 $S_n,P_n$ ($n\lt m$) 으로 연산을 준 환이다. $S_n,P_n$ 은 $a_0,\dots,a_n,b_0,\dots,b_n$ 만 쓰므로 이 연산이 정의된다. $W_1(A)=A$ 다. $W_2(\mathbb F_2)$ 는 원소가 넷이고, $(1,0)$ 을 거듭 더하면 $(0,1)$, $(1,1)$, $(0,0)$ 이 차례로 나오므로 $\mathbb Z/4$ 와 같다.

## Frobenius 와 Verschiebung

$A$ 가 표수 $p$ 일 때 **Frobenius 사상(Frobenius map)** $F$ 는 다음처럼 성분별로 $p$ 제곱하는 사상이다.

$$
F(a_0,a_1,\dots) = (a_0^p,a_1^p,\dots)
$$

**Verschiebung 사상(Verschiebung map)** $V$ 는 다음처럼 성분을 한 칸 미는 사상이다.

$$
V(a_0,a_1,\dots) = (0,a_0,a_1,\dots)
$$

$A=\mathbb F_p$ 에서는 $a^p=a$ 이므로 $F$ 가 항등사상이고, $V(1,0,0,\dots)=(0,1,0,\dots)$ 은 위에서 계산한 $p\cdot(1,0,0,\dots)$ 과 같다.

# 성질

## 덧셈과 곱셈 다항식

Witt 에 따르면, 모든 $n$ 에서 $w_n(S_n)$ 과 $w_n(P_n)$ 이 고스트 성분의 합과 곱이 되도록 하는 정수계수 다항식족 $S_n, P_n \in\mathbb Z\lbrack a_0,\dots,a_n,b_0,\dots,b_n\rbrack$ 이 유일하게 있다[^1]. 곧 정의 절의 두 식을 만족하는 다항식족이 하나뿐이다.

증명은 $p$ 가 가역인 환에서 시작한다. 그런 환에서는 고스트 사상 $a\mapsto(w_0(a),w_1(a),\dots)$ 가 전단사다. $w_n(a)$ 가 $p^n a_n$ 에 앞 성분만으로 된 식을 더한 꼴이므로 $a_n$ 을 $w_0,\dots,w_n$ 으로 풀 수 있다. 그러므로 $\mathbb Z\lbrack 1/p\rbrack$ 계수에서 $S_n$ 과 $P_n$ 이 유일하게 정해진다. 그 계수가 정수라는 것은 $x\equiv y \bmod p^k$ 에서 $x^p\equiv y^p \bmod p^{k+1}$ 이 따라오는 합동을 써서 $n$ 에 대한 귀납으로 확인한다.

## 극한과 Frobenius 관계

$W(A)$ 는 사영극한 $\varprojlim_m W_m(A)$ 다. 표수 $p$ 에서 $F$ 는 환 준동형이고 $V$ 는 덧셈군 준동형이다. 둘은 $FV=VF=p$ 와 $V(F(a)\thinspace b) = a\thinspace V(b)$ 를 만족한다.

## 유한체의 Witt 벡터

$W(\mathbb F_p)\cong\mathbb Z_p$ 이고, 차수 $p^f$ [유한체](finite-fields.md)에서 $W(\mathbb F_{p^f})$ 는 $\mathbb Q_p$ 의 차수 $f$ 불분기 확대의 정수환이다.

증명은 법 $p^m$ 환원에서 시작한다. 성분을 정수로 올린 뒤 고스트 성분 $w_{m-1}$ 을 법 $p^m$ 으로 보면 $W_m(\mathbb F_p)\cong\mathbb Z/p^m$ 이고, 사영극한을 취한다. Teichmüller 대표원 $a\mapsto(a,0,0,\dots)$ 이 곱셈을 보존하므로 $\mathbb F_p^{\times}$ 가 $\mathbb Z_p^{\times}$ 로 올라간다.

## 완전환의 올림

$A$ 가 표수 $p$ 의 완전환, 곧 Frobenius가 전단사인 환이면 $W(A)$ 는 $p$ 로 나눈 잉여환이 $A$ 인 $p$ 진 완비 환이고, 그런 환은 동형을 제외해 유일하다[^1].

표수 $p$ 의 대상을 표수 $0$ 으로 올려 다루는 길이 이 유일성에서 나온다. [p 진 Hodge 이론](p-adic-hodge-theory.md)의 주기환과 결정 코호몰로지의 계수환이 $W$ 로 만들어진다.

## Artin–Schreier–Witt 이론

$\wp$ 를 Witt 벡터로 확장해 $\wp = F-1$ 로 둔다. 표수 $p$ 체 $K$ 와 분리 가능 폐포 $K^{\mathrm{sep}}$ 에 대해 $\wp: W_m(K^{\mathrm{sep}})\to W_m(K^{\mathrm{sep}})$ 는 전사이고 핵이 $W_m(\mathbb F_p)=\mathbb Z/p^m$ 이다.

Witt 에 따르면 $K$ 의 지수 $p^m$ 아벨 확대는 몫군 $W_m(K)/\wp\thinspace W_m(K)$ 의 부분군과 일대일 대응한다[^2]. 차수 $p^m$ 순환확대는 그 몫군에서 위수 $p^m$ 인 원소가 생성하는 부분군에 대응한다.

증명은 $\wp$ 의 핵에서 시작한다. 핵이 $\mathbb Z/p^m$ 이므로 짧은 [완전열](exact-sequences.md) $0\to\mathbb Z/p^m\to W_m(K^{\mathrm{sep}})\to W_m(K^{\mathrm{sep}})\to 0$ 을 얻고, [Galois 코호몰로지](galois-cohomology.md)의 긴 완전열에서 다음 동형이 나온다.

$$
H^1(\mathrm{Gal}(K^{\mathrm{sep}}/K),\mathbb Z/p^m)\cong W_m(K)/\wp\thinspace W_m(K)
$$

$m=1$ 에서 $W_1=K$ 이므로 Artin–Schreier 이론의 대응이 된다.

# 활용

## 차수 p² 순환확대의 생성

$a=(a_0,a_1)\in W_2(K)$ 에 대해 $\wp(y)=a$ 의 해 $y=(y_0,y_1)$ 을 더한다. $p$ 가 홀수이면 첫 성분은 $y_0^p-y_0=a_0$ 이고 둘째 성분은 $y_1^p-y_1 = a_1 - c(y_0^p, -y_0)$ 꼴로 아래 층의 해 $y_0$ 를 포함한다. 두 층이 이렇게 얽혀 Galois 군이 $\mathbb Z/p^2$ 가 된다.

## 불분기 확대의 구성

$\mathbb Q_p$ 의 차수 $f$ 불분기 확대를 $W(\mathbb F_{p^f})$ 의 분수체로 얻는다. [p 진수](p-adic-numbers.md)의 확대를 분류할 때 불분기 부분을 유한체의 확대로 바꾸어 다루는 길이 이 구성이다.

## 형식군과 Dieudonné 이론

완전체 위의 $p$ 진 형식군은 $W(k)$ 에 $F$ 와 $V$ 를 더해 만든 Dieudonné 환 위의 모듈로 분류한다. 표수 $p$ 의 [아벨 다양체](abelian-varieties.md)에서는 $p$ 가분군이 그 모듈로 기술된다.

[^1]: J.-P. Serre, *Local Fields*, Springer (1979), II §5–6. Witt 벡터 다항식의 존재와 유일성, 완전환 위 올림의 유일성.

[^2]: Lang, *Algebra*, 3rd ed., VI §8 "Artin–Schreier–Witt theory". 지수 pᵐ 아벨 확대와 Wₘ(K)/℘Wₘ(K) 의 대응.

# 연관 문서

## 선수지식

- [Artin–Schreier 이론](artin-schreier-theory.md)
- [p 진수](p-adic-numbers.md)

## 더 알아보기

아직 연결한 문서가 없다.

#field_theory #algebra #number_theory
