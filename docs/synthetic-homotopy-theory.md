# 합성 호모토피론

# 개요

**합성 호모토피론(synthetic homotopy theory)** 은 호모토피 타입을 기본 대상으로 두고, 위상공간이나 다른 집합론 모형으로 짓지 않은 채 호모토피론의 정리를 증명하는 방식이다[^1]. 원의 기본군이 정수라는 고전 증명은 실직선을 원에 감아 덮개공간을 만든다. [호모토피 타입 이론](homotopy-type-theory.md)의 원은 위상공간이 아니어서 감을 실직선이 없다[^3]. 합성 호모토피론은 그 덮개를 원의 재귀와 일가성으로 직접 정의하고, 같은 방식으로 구면의 [호모토피군](homotopy-groups.md)과 매달기, 섬유다발의 정리를 타입 이론 안에서 증명한다.

# 직관

고전 호모토피론에서 공간은 점의 집합에 위상을 준 것이고, 경로는 연속함수 $\lbrack 0,1\rbrack\to X$ 다. Brunerie, Licata, Lumsdaine 의 발표 자료는 이런 방식을 해석적(analytic)이라 부른다[^4]. 경로를 다루려면 먼저 구간과 연속성을 정의해야 하고, 원 $S^1$ 의 기본군을 계산하려면 실직선 $\mathbb R$ 과 사상 $t\mapsto e^{2\pi it}$ 같은 바깥 재료가 필요하다.

타입 이론에서는 경로가 처음부터 있다. 타입 $A$ 의 두 원소 $x,y$ 에 대해 등식 타입 $x=y$ 의 원소를 $x$ 에서 $y$ 로 가는 경로로 읽는다[^4]. 이 경로는 구간에서 오는 함수가 아니라 기본 개념이다. 원은 [고차 귀납 타입](higher-inductive-types.md)으로 점 $\mathrm{base}$ 와 경로 $\mathrm{loop}\colon\mathrm{base}=\mathrm{base}$ 하나로 정의되고, 이 정의 밖에 원을 이루는 점의 집합은 없다.

그래서 기본군 계산도 바깥 재료 없이 해야 한다. 고전 증명은 덮개 $\mathbb R\to S^1$ 의 올이 $\mathbb Z$ 임을 쓴다. 합성 증명은 원 위의 타입족 $\mathrm{code}\colon S^1\to\mathcal U$ 를 원의 재귀 원리로 정의한다. $\mathrm{base}$ 의 상은 $\mathbb Z$ 이고, $\mathrm{loop}$ 의 상은 $n\mapsto n+1$ 이라는 동치를 일가성으로 등식으로 바꾼 것이다[^3]. 이 타입족이 덮개 역할을 하고, 고전 증명의 축약 가능성 논증 자리에는 경로 귀납, 원의 귀납, 정수의 귀납이 들어간다[^3]. 그 결과가 $(\mathrm{base}=\mathrm{base})\simeq\mathbb Z$ 다.

# 정의

## 기본 대응

합성 호모토피론은 다음 대응으로 호모토피론의 개념을 타입 이론의 개념으로 옮긴다[^4][^6].

| 호모토피론 | 타입 이론 |
| --- | --- |
| 공간 | 타입 |
| 점 | 원소 |
| 경로 | 등식 타입의 원소 |
| 섬유다발 | 의존 타입 |
| 원, 구면 | 고차 귀납 타입 |

여기서 공간은 위상으로 정의되지 않고 기본 개념으로 공리화된다[^6]. 그래서 점집합 위상에 기대는 결과는 없고, 특이 코호몰로지처럼 호모토피 불변이 아닌 고전 정의는 그대로 옮길 수 없다[^6].

표의 넷째 줄을 원으로 확인한다. 직관 절의 타입족 $\mathrm{code}$ 는 원 $S^1$ 위의 의존 타입이고, $\mathrm{base}$ 위의 올이 $\mathbb Z$ 인 섬유다발에 해당한다. $\mathrm{loop}$ 를 따라 올을 옮기면 $n\mapsto n+1$ 이므로, 원을 한 바퀴 돌 때 올이 한 칸씩 밀리는 덮개 $\mathbb R\to S^1$ 의 모습이 의존 타입 하나로 적힌다.

## 호모토피군과 연결성

점 $x\_0$ 이 있는 타입 $X$ 의 루프 공간 $\Omega X$ 는 등식 타입 $x\_0=x\_0$ 이고, $\Omega^n X$ 는 이것을 $n$ 번 되풀이한 것이다. $n$ 차 호모토피군 $\pi\_n(X)$ 는 $\Omega^n X$ 를 집합으로 절단한 타입으로 정의한다. 이 절단은 경로 사이의 고차 경로를 지우고 경로가 있는지 없는지만 남긴다.

타입 $X$ 가 $n$ 연결이라는 것은 $X$ 를 $n$ 단계에서 절단한 타입이 한 점과 동치라는 것이다. 고전적으로는 $k\le n$ 인 모든 $k$ 차 호모토피군이 자명한 공간에 해당한다. 원 $S^1$ 은 $0$ 연결이고 $1$ 연결이 아니다. 경로로 이어지지 않는 점이 없어 $0$ 단계 절단은 한 점이지만, 직관 절의 계산으로 $\pi\_1(S^1)=\mathbb Z$ 가 자명하지 않기 때문이다.

# 성질

## 증명된 결과

HoTT 책 8장은 다음을 타입 이론 안에서 증명한다[^1]. 괄호 안은 책의 8장 주석이 적은 증명자다.

- $\pi\_1(S^1)\cong\mathbb Z$. Shulman 이 호모토피론식 계산을 했고, Licata 가 부호화-복호화(encode-decode) 증명을 찾았다[^1][^3].
- $k\lt n$ 에서 $\pi\_k(S^n)$ 이 자명함(Brunerie)과 호모토피군의 긴 완전열(Voevodsky)[^1].
- Hopf 섬유다발. Lumsdaine 이 구성했고 Brunerie 가 전체 공간이 $S^3$ 임을 보여 $\pi\_2(S^2)$ 와 $\pi\_3(S^2)$ 를 얻었다[^1].
- $\pi\_n(S^n)\cong\mathbb Z$ (Licata, Brunerie)와 [Seifert–van Kampen 정리](seifert-van-kampen.md)(Shulman)[^1].
- [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md) $K(G,n)$ 의 구성(Licata)과 덮개공간 이론(Hou)[^1].

## Freudenthal 매달기 정리

[Freudenthal 매달기 정리](freudenthal-suspension.md)의 합성 판은 다음이다. 점 $x\_0$ 이 있는 타입 $X$ 가 $n$ 연결이면, 매달기 $\Sigma X$ 의 북극 $\mathrm N$ 을 밑점으로 잡은 루프 공간으로 가는 표준 사상 $X\to\Omega(\Sigma X,\mathrm N)$ 이 $2n$ 연결이다[^4]. 고전 판의 "매달기 사상이 $2n$ 차까지 동형" 이 이 사상의 연결성으로 적힌다. 책의 8장 주석에 따르면 Lumsdaine 이 증명했고 Licata 와 Lumsdaine 이 형식화했다[^1].

## Blakers–Massey 정리

Hou, Finster, Licata, Lumsdaine 은 Blakers–Massey 연결성 정리를 타입 이론 안에서 증명하고 컴퓨터로 검증했다[^5]. 타입 $X,Y$ 와 타입족 $Q\colon X\to Y\to\mathcal U$ 를 두고, 각 $x$ 에 대해 $\sum\_{y\colon Y}Q(x,y)$ 가 $m$ 연결이고 각 $y$ 에 대해 $\sum\_{x\colon X}Q(x,y)$ 가 $n$ 연결이면, $Q$ 로 $X$ 와 $Y$ 를 붙인 밀어내기(pushout)에서 $Q(x,y)$ 의 원소를 $x$ 와 $y$ 의 상을 잇는 경로로 보내는 사상 $\mathrm{glue}$ 가 $(m+n)$ 연결이라는 진술이다[^5].

호모토피론에서 새 결과는 아니고 새 증명이다[^5]. 저자들은 이 증명을 임의의 $\infty$ 토포스에서의 증명으로 옮겼고, 그 증명은 앞선 $\infty$ 토포스 판 증명보다 훨씬 기초적이다[^5]. 형식화는 두 가지이고 각각 라이브러리를 빼고 약 700 줄이다[^5].

## 구면의 넷째 호모토피군

Brunerie 는 학위논문에서 $\pi\_4(S^3)\cong\mathbb Z/2\mathbb Z$ 를 구성적이고 순수하게 호모토피론적인 방법으로 증명했다[^6]. 이 값은 고전적으로 Freudenthal 이 처음 증명했다[^6].

증명은 두 단계다[^6]. 앞 단계는 James 구성과 Whitehead 곱으로 $\pi\_4(S^3)\cong\mathbb Z/n\mathbb Z$ 인 자연수 $n$ 이 있음을 보이고, $n$ 을 $\pi\_3(S^2)\cong\mathbb Z$ 안의 Whitehead 곱의 상으로 정의한다. 뒤 단계는 [Hopf 불변량](hopf-invariant.md), 코호몰로지, Gysin 열로 $n$ 을 $1$ 이나 $2$ 로 좁힌 뒤 $n=2$ 를 보인다.

$n$ 은 정의가 있으므로 원리적으로 계산할 수 있어야 하지만, 학위논문은 그 계산을 아무도 하지 못했다고 적고 호모토피 타입 이론의 중요한 열린 문제로 꼽았다[^6]. 이 $n$ 에 해당하는 수를 Brunerie 수(Brunerie number) $\beta$ 라 부른다[^7]. Ljungström 과 Mörtberg 는 $\beta=\pm 2$ 의 더 간단한 새 증명을 내고, 더 간단하게 정의한 Brunerie 수가 [입방체 타입 이론](cubical-type-theory.md)을 구현한 Cubical Agda 에서 빠르게 $-2$ 로 정규화됨을 보였다[^7]. 증명 전체를 Cubical Agda 로 형식화했다[^7].

# 활용

## 모형으로의 번역

합성 증명은 호모토피 타입 이론의 모든 모형에서 성립한다. 발표 자료는 단체집합(simplicial set), 따라서 위상공간에서부터 $\infty$ 토포스까지를 적용 범위로 들었다[^4]. 한 번의 합성 증명이 위상공간의 정리와 $\infty$ 토포스의 정리를 함께 준다. Blakers–Massey 정리의 경우 이 번역이 기존 증명보다 기초적인 새 증명이 되었다[^5].

## 기계 검증

합성 증명은 증명 보조기로 바로 검증된다. nLab 은 집합론에서 출발해 교과서 여러 권 분량을 먼저 형식화하지 않아도 된다는 점을 이 방식의 이점으로 든다[^2]. 같은 항목은 일가성과 고차 귀납 타입이 기본으로 들어 있는 입방체 판 호모토피 타입 이론이 합성 호모토피론에 쓰인다고 적고, 많은 등식이 정의상 성립하지 않아 경로 대수가 복잡해지는 것을 어려움으로 든다[^2].

## 증명에서 값 뽑기

구성적 증명은 실행할 수 있다[^4]. 고전 증명에서는 증명이 특별히 좋지 않으면 $\pi\_4(S^3)\cong\mathbb Z/n\mathbb Z$ 의 $n$ 을 계산할 수 없지만, 구성적 증명에서는 정의를 정규화해 값을 얻을 수 있다[^4]. 앞 절의 $-2$ 가 그렇게 얻은 값이다[^7].

[^1]: The Univalent Foundations Program, *Homotopy Type Theory: Univalent Foundations of Mathematics*, Institute for Advanced Study (2013), arXiv:1308.0729, "How to read this book", 8장과 8장 주석.
[^2]: nLab, "synthetic homotopy theory", https://ncatlab.org/nlab/show/synthetic+homotopy+theory
[^3]: D. R. Licata, M. Shulman, "Calculating the Fundamental Group of the Circle in Homotopy Type Theory", LICS 2013, 223–232, arXiv:1301.3443.
[^4]: Guillaume Brunerie, Daniel R. Licata, Peter LeFanu Lumsdaine, "Homotopy Theory in Type Theory" 발표 자료, https://www.dlicata.wescreates.wesleyan.edu/pubs/bll13homotopy/bll13homotopy.pdf
[^5]: Kuen-Bang Hou, Eric Finster, Dan Licata, Peter LeFanu Lumsdaine, "A mechanization of the Blakers-Massey connectivity theorem in Homotopy Type Theory", arXiv:1605.03227.
[^6]: G. Brunerie, "On the homotopy groups of spheres in homotopy type theory", 박사학위논문, Université de Nice Sophia Antipolis (2016), arXiv:1606.05916.
[^7]: A. Ljungström, A. Mörtberg, "Formalising and Computing the Fourth Homotopy Group of the 3-Sphere in Cubical Agda", arXiv:2302.00151.

# 연관 문서

## 선수지식

- [고차 귀납 타입](higher-inductive-types.md)
- [호모토피군](homotopy-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#foundations #algebraic_topology #logic
