# Artin–Schreier 이론

# 개요

**Artin–Schreier 이론(Artin–Schreier theory)** 은 $p$ 를 $p$ 번 더하면 $0$ 이 되는 체, 곧 표수 $p$ 인 체에서 방정식 $y^p-y=a$ 의 근을 더해 만드는 확대를 다루는 이론이다. 원소가 $0,1$ 뿐인 체에서 $y^2-y=1$ 은 $y=0,1$ 을 넣으면 좌변이 모두 $0$ 이어서 근이 없고, 근 $y$ 하나를 넣으면 원소 $4$ 개인 체가 나오며 다른 근은 $y+1$ 이다. Artin–Schreier 이론은 표수 $p$ 인 체의 차수 $p$ 순환확대가 모두 이런 방정식으로 얻어짐을 보이고, 어떤 $a$ 들이 같은 확대를 주는지 정한다.

# 직관

$\mathbb F_p(t)$ 의 차수 $p$ Galois 확대를 만들려 한다. 표수가 $p$ 가 아닐 때는 $n$ 제곱근을 더해 차수 $n$ 순환확대를 얻었으므로, $n=p$ 에서 같은 것을 해 본다.

$x^p-t$ 의 근 하나를 $\theta$ 라 한다. 표수 $p$ 에서 $p$ 제곱 사상이 덧셈을 보존하므로 $(x-\theta)^p=x^p-\theta^p=x^p-t$ 이고, $x^p-t$ 의 근은 $\theta$ 하나뿐이다. $\theta$ 를 다른 근으로 보낼 수 없으니 $\mathbb F_p(t)(\theta)$ 의 자기동형은 항등 하나이고, 차수는 $p$ 인데 Galois 확대가 아니다.

$x\mapsto x^p$ 가 덧셈을 보존해 $x^p-t$ 가 완전 $p$ 승이 되므로 근이 한 점에 겹친다. 덧셈을 보존하는 사상은 그대로 쓰면서 근이 흩어지게 바꾼다. $y\mapsto y^p-y$ 도 덧셈을 보존하고, 이 사상으로 $t$ 를 끌어올려 $y^p-y=t$ 를 푼다. 두 근 $y_1,y_2$ 의 차는 $(y_1-y_2)^p-(y_1-y_2)=0$ 을 만족하므로 $y^p-y=0$ 의 근, 곧 $\mathbb F_p$ 의 원소다.

근 하나 $y$ 를 넣으면 $y,y+1,\dots,y+(p-1)$ 이 모두 들어오므로 $\mathbb F_p(t)(y)$ 는 $y^p-y-t$ 의 분해체다. $y\mapsto y+c$ 가 자기동형이고 $c\in\mathbb F_p$ 를 고르는 것이 Galois 군이므로 군은 $\mathbb Z/p$ 이고, 차수 $p$ 순환확대가 나온다.

# 정의

$K$ 를 표수 $p$ 인 체라 한다. **Artin–Schreier 사상(Artin–Schreier map)** 은 $K$ 에서 $K$ 로 가는 다음 사상이다.

$$
\wp(x)=x^p-x
$$

$K=\mathbb F_2$ 이면 $\wp(0)=\wp(1)=0$ 이므로 $\wp(K)=\lbrace 0\rbrace$ 다. $K=\mathbb F_p(t)$ 이면 $\wp(t)=t^p-t$ 다.

## Artin–Schreier 확대

$a\in K\setminus\wp(K)$ 에 대해 $y^p-y-a$ 의 근 하나를 더한 확대 $L=K(y)$ 를 $a$ 의 **Artin–Schreier 확대(Artin–Schreier extension)** 라 한다.

$K=\mathbb F_2$ 와 $a=1\notin\wp(K)$ 에서 $y^2-y-1=y^2+y+1$ 은 $\mathbb F_2$ 에 근이 없고, 그 근을 더한 $L$ 은 원소가 $4$ 개인 체 $\mathbb F_4$ 다. 직관 절의 $\mathbb F_p(t)(y)$ 는 $a=t$ 의 Artin–Schreier 확대다.

## Artin–Schreier 쌍

$\Delta$ 를 $\wp(K)\subseteq\Delta\subseteq K$ 인 덧셈 부분군이라 하고, $L=K(\wp^{-1}\Delta)$ 를 $\Delta$ 의 원소 $a$ 마다 $\wp(y)=a$ 의 근을 모두 더한 체라 한다. 다음 사상을 **Artin–Schreier 쌍(Artin–Schreier pairing)** 이라 한다.

$$
\mathrm{Gal}(L/K)\times\Delta/\wp(K)\longrightarrow\mathbb F_p
$$

이 사상은 $(\sigma,a)$ 를 $\sigma(y)-y$ 로 보낸다. 여기서 $y$ 는 $\wp(y)=a$ 인 근이다.

$K=\mathbb F_2$, $\Delta=\mathbb F_2$ 이면 $L=\mathbb F_4$ 이고, $\sigma(z)=z^2$ 와 $a=1$ 의 값은 $\sigma(y)-y=y^2+y=1$ 이다.

# 성질

## 사상과 쌍의 기본 성질

표수 $p$ 에서 $(x+y)^p=x^p+y^p$ 이므로 $\wp$ 는 덧셈군의 준동형이다. 핵은 $x^p=x$ 를 만족하는 원소 전체, 곧 소체 $\mathbb F_p$ 다. Artin–Schreier 확대는 $\lbrack L:K\rbrack=p$ 이고 $\mathrm{Gal}(L/K)\cong\mathbb Z/p$ 이며, 직관 절의 계산이 그 증명이다. Artin–Schreier 쌍의 값은 $\wp(y)=a$ 인 근 $y$ 의 선택에 의존하지 않고 양쪽 변수에 대해 준동형이다.

## 차수 p 순환확대의 생성

$K$ 가 표수 $p$ 이고 $L/K$ 가 차수 $p$ 의 순환확대이면 $\wp(y)\in K$ 인 $y\in L$ 이 있어 $L=K(y)$ 다[^1].

증명은 대각합이 $1$ 인 원소에서 시작한다. $\sigma$ 를 $\mathrm{Gal}(L/K)$ 의 생성원이라 한다. $L/K$ 가 분리확대이므로 대각합 $\mathop{\mathrm{Tr}}\nolimits_{L/K}$ 는 전사이고, $\mathop{\mathrm{Tr}}\nolimits_{L/K}(\alpha)=1$ 인 $\alpha\in L$ 을 잡는다. 그리고 다음 원소를 $y$ 로 둔다.

$$
y=-\sum i\thinspace\sigma^{i}(\alpha)
$$

합은 $i=0,\dots,p-1$ 에 걸친다. $\sigma^{p}=\mathrm{id}$ 와 $p-1=-1$ 에서 $\sigma(y)-y$ 는 $\sigma^{i}(\alpha)$ 를 $i=0,\dots,p-1$ 에 걸쳐 더한 값, 곧 대각합 $1$ 이다. 그러면 $\sigma(\wp(y))=\wp(y+1)=\wp(y)$ 이므로 $\wp(y)$ 는 $\sigma$ 가 고정하는 원소, 곧 $K$ 의 원소다. $\sigma(y)\ne y$ 이므로 $y\notin K$ 이고 $\lbrack L:K\rbrack=p$ 가 소수이므로 $L=K(y)$ 다.

[Hilbert 정리 90](hilbert-theorem-90.md)은 곱셈군에서 $\mathop{\mathrm{N}}\nolimits_{L/K}(a)=1$ 인 원소를 $b/\sigma(b)$ 로 적는다. 위 계산은 그 덧셈군 판본 $H^1(G,L)=0$ 을 대각합으로 쓴 것이다.

## 기약성 판정

$a\in K$ 에 대해 $y^p-y-a$ 는 $a\notin\wp(K)$ 이면 $K\lbrack y\rbrack$ 에서 기약이고, $a\in\wp(K)$ 이면 일차 인자 $p$ 개로 완전히 분해한다.

증명은 근들이 서로 평행이동이라는 사실로 한다. $a=\wp(c)$ 이면 근이 $c,c+1,\dots,c+p-1$ 로 모두 $K$ 에 있다. 역으로 $a\notin\wp(K)$ 라 하고 차수 $d$ 인 모닉 인자를 하나 잡는다.

근 하나를 $y$ 라 하면 모든 근이 $y+c$ 꼴이므로 그 인자의 근은 $y+c_1,\dots,y+c_d$ 이고, 근의 합은 $dy$ 에 $c_1,\dots,c_d$ 의 합을 더한 값이며 $K$ 에 있다. $d\lt p$ 이면 $d$ 가 $K$ 에서 가역이므로 $y\in K$ 가 되어 $a=\wp(y)\in\wp(K)$ 다. 따라서 $d=p$ 다.

## 유한체의 판정

$q=p^{n}$ 이고 $a\in\mathbb F_q$ 일 때, $y^p-y-a$ 가 $\mathbb F_q\lbrack y\rbrack$ 에서 기약일 필요충분조건은 $\mathop{\mathrm{Tr}}\nolimits_{\mathbb F_q/\mathbb F_p}(a)\ne0$ 이라는 것이다.

증명은 $\wp$ 의 상과 대각합의 핵을 비교한다. $\mathrm{Tr}(c^{p})$ 는 $c^{p^{i+1}}$ 을 $i=0,\dots,n-1$ 에 걸쳐 더한 값이므로 $\mathrm{Tr}(c)$ 와 같고, 따라서 $\mathrm{Tr}(\wp(c))=0$ 이며 $\wp(\mathbb F_q)\subseteq\ker\mathrm{Tr}$ 다. $\wp$ 의 핵이 $\mathbb F_p$ 이므로 상의 크기는 $q/p$ 이고, 대각합이 전사이므로 그 핵의 크기도 $q/p$ 다. 크기가 같은 포함이므로 $\wp(\mathbb F_q)=\ker\mathrm{Tr}$ 이고, 앞의 기약성 판정에 넣으면 된다.

## Kummer 이론과 맺는 대응

[Kummer 이론](kummer-theory.md)은 바닥 체가 $1$ 의 원시 $n$ 제곱근을 포함하고 표수가 $n$ 을 나누지 않을 때 지수 $n$ 아벨 확대를 분류한다. 표수 $p$ 에서 $n=p$ 인 경우가 그 조건 밖에 있고, Artin–Schreier 이론이 곱셈군 $K^{\times}$ 와 $n$ 제곱 사상을 덧셈군 $K$ 와 $\wp$ 로 바꾸어 그 경우를 분류한다.

| | Kummer 이론 | Artin–Schreier 이론 |
| --- | --- | --- |
| 바닥 체의 조건 | $\mu_n\subseteq K$, $\mathrm{char}\thinspace K\nmid n$ | $\mathrm{char}\thinspace K=p$ |
| 쓰는 군 | 곱셈군 $K^{\times}$ | 덧셈군 $K$ |
| 사상 | $x\mapsto x^{n}$ | $x\mapsto x^{p}-x$ |
| 사상의 핵 | $\mu_n$ | $\mathbb F_p$ |
| 분류하는 몫 | $K^{\times}/(K^{\times})^{n}$ | $K/\wp(K)$ |
| 생성 다항식 | $x^{n}-a$ | $y^{p}-y-a$ |
| 소멸하는 코호몰로지 | $H^1(G,L^{\times})=1$ | $H^1(G,L)=0$ |

## 차수 pᵐ 순환확대

$\wp$ 가 분류하는 것은 지수 $p$ 아벨 확대까지다. 차수 $p^{m}$ 순환확대는 길이 $m$ 의 [Witt 벡터](witt-vectors.md)에 $\wp$ 를 성분별로 확장한 사상으로 분류하고, 이것을 Artin–Schreier–Witt 이론이라 한다[^2].

# 활용

- [에탈 기본군](etale-fundamental-group.md). 표수 $p$ 의 아핀 직선의 에탈 기본군이 자명하지 않은 것은 $y^p-y=f(t)$ 꼴 덮개가 있기 때문이고, 그 덮개가 Artin–Schreier 확대다. 야생 분기를 다루는 절이 이 다항식을 정의 없이 쓴다.
- [Galois 이론](galois-theory.md)의 분리성. 그 문서는 $\mathbb F_p(t)$ 위 $x^p-t$ 를 분리가능하지 않은 다항식의 예로 든다. 같은 체에서 같은 차수의 Galois 확대를 주는 다항식이 $y^p-y-t$ 다.
- [유한체](finite-fields.md) 위 기약 다항식. $\mathbb F_q$ 에서 차수 $p$ 인 기약 다항식 $y^p-y-a$ 를 고르는 일이 $\mathrm{Tr}(a)\ne0$ 인 $a$ 를 고르는 일로 바뀐다.

[^1]: Lang, *Algebra*, 3rd ed., VI §6 "Artin–Schreier extensions". 차수 p 순환확대의 생성과 대응 정리.

[^2]: Serre, *Local Fields*, Ch. II §5. Witt 벡터와 차수 pᵐ 순환확대의 분류.

# 연관 문서

## 선수지식

- [Galois 이론](galois-theory.md)
- [유한체](finite-fields.md)

## 더 알아보기

- [Witt 벡터](witt-vectors.md)

#field_theory #algebra #number_theory #group_theory
