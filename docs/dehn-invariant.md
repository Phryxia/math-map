# Dehn 불변량

# 개요

**Dehn 불변량(Dehn invariant)** 은 다면체의 모서리마다 길이와 이면각을 짝지어 더한 양으로, 다면체를 유한 개의 조각으로 잘라 다시 붙여도 바뀌지 않는다. 넓이가 같은 두 다각형은 한쪽을 유한 개의 다각형 조각으로 잘라 옮겨 붙이면 다른 쪽이 된다. 부피가 같은 정육면체와 정사면체도 그렇게 되는지가 Hilbert 의 세 번째 문제(Hilbert's third problem)였다.

Dehn 불변량은 정육면체에서 $0$ 이고 정사면체에서 $0$ 이 아니므로, 그렇게 되지 않는다고 답한다.

# 직관

다각형 두 개의 넓이가 같으면 한쪽을 잘라 붙여 다른 쪽을 만들 수 있다는 것이 [Wallace–Bolyai–Gerwien 정리](wallace-bolyai-gerwien.md)다. 그래서 평면에서는 넓이 하나가 잘라 붙이기의 유일한 장애다.

공간에서 정육면체를 잘라 붙여 정사면체를 만들려 한다고 하자. 조각을 붙이면 조각들의 모서리가 맞닿고, 맞닿은 자리의 이면각이 다시 모인다. 다면체 안쪽의 모서리에서는 각이 모여 $2\pi$ 가 되고, 겉면 위의 모서리에서는 $\pi$ 가 된다.

$\pi$ 의 유리수배인 각은 이렇게 모으고 나누는 과정에서 생기고 사라질 수 있다. 정육면체의 이면각 $\pi/2$ 는 $\pi$ 의 유리수배이고, 정사면체의 이면각 $\arccos(1/3)$ 은 그렇지 않다. 각을 $\pi$ 의 유리수배를 무시하고 세면 정사면체의 모서리는 잘라 붙여도 지워지지 않는 양을 남긴다.

# 정의

## 잘라 붙이기 합동

두 다면체 $P$, $Q$ 를 각각 내부가 겹치지 않는 다면체 $P_1,\dots,P_k$ 와 $Q_1,\dots,Q_k$ 로 나누어 모든 $i$ 에서 $P_i$ 와 $Q_i$ 가 합동이면, $P$ 와 $Q$ 가 **잘라 붙이기 합동(scissors congruent)** 이라 한다.

## Dehn 불변량

[볼록 다면체](convex-polytopes.md) $P$ 의 모서리 $e$ 의 길이를 $\ell(e)$, 이면각을 $\theta(e)$ 라 할 때, Dehn 불변량은 다음 원소다.

$$
D(P)=\sum_e \ell(e)\otimes\theta(e)\in\mathbb R\otimes_{\mathbb Z}\mathbb R/\pi\mathbb Z
$$

$\otimes$ 는 아벨 군의 [텐서곱](tensor-products.md)이다. $\mathbb R/\pi\mathbb Z$ 는 각을 $\pi$ 의 정수배를 무시하고 본 것이다.

정육면체의 모서리 $12$ 개는 길이 $a$, 이면각 $\pi/2$ 이다. $a\otimes\pi/2=(a/2)\otimes\pi=0$ 이므로 $D=0$ 이다. 한 변이 $a$ 인 정사면체는 $D=6a\otimes\arccos(1/3)$ 이다.

# 성질

## 텐서곱의 계산

정리. $x\otimes\theta=0$ 인 것은 $x=0$ 이거나 $\theta$ 가 $\pi$ 의 유리수배인 것과 동치다[^1].

$\theta=(p/q)\pi$ 이면 $x\otimes\theta=(x/q)\otimes p\pi=0$ 이다. 역은 $\mathbb R$ 과 $\mathbb R/\pi\mathbb Q$ 를 유리수 위 벡터 공간으로 보고 기저를 잡아 확인한다.

## 정사면체의 이면각

정리. $\arccos(1/3)$ 은 $\pi$ 의 유리수배가 아니다[^1].

증명의 요지. $\theta=\arccos(1/3)$ 에서 덧셈정리로 다음 점화식이 나온다.

$$
\cos((n+1)\theta)=\tfrac23\cos(n\theta)-\cos((n-1)\theta)
$$

귀납으로 $\cos(n\theta)=a_n/3^n$ 이고 $a_n$ 은 $3$ 의 배수가 아닌 정수다. $n\theta$ 가 $\pi$ 의 정수배이면 $\cos(n\theta)=\pm1$ 이어야 하는데 $n\ge1$ 에서 $a_n/3^n$ 은 정수가 아니다.

그래서 정사면체의 Dehn 불변량은 $0$ 이 아니다.

## 잘라 붙이기에 대한 불변성

정리. $P$ 를 다면체 조각 $P_1,\dots,P_k$ 로 나누면 $D(P)=\sum_i D(P_i)$ 다[^1].

증명의 요지. 조각의 모서리를 더 잘게 나누어 모두 선분 조각으로 맞춘다. $P$ 의 모서리 위의 선분에서는 조각들의 이면각이 모여 $P$ 의 이면각이 된다. $P$ 의 면 위의 선분에서는 합이 $\pi$, 내부의 선분에서는 $2\pi$ 이므로 $\ell\otimes\pi=0$ 이 되어 사라진다.

## Dehn 정리

정리. 부피가 같은 정육면체와 정사면체는 잘라 붙이기 합동이 아니다(Dehn, 1900)[^2].

두 다면체가 잘라 붙이기 합동이면 합동인 조각의 Dehn 불변량이 같으므로 불변성에서 $D(P)=D(Q)$ 다. 정육면체는 $0$, 정사면체는 $0$ 이 아니다.

## Sydler 정리

정리. 두 다면체가 잘라 붙이기 합동인 것은 부피와 Dehn 불변량이 모두 같은 것과 동치다(Sydler, 1965)[^1].

# 활용

- 부피의 정의. 평면에서는 넓이를 잘라 붙여 직사각형으로 옮겨 정의할 수 있다. 공간에서는 Dehn 정리 때문에 각뿔의 부피 공식 $V=\frac13 Sh$ 를 잘라 붙이기만으로 얻을 수 없고, 극한을 쓰는 [Riemann 적분](riemann-integral.md)이나 [Cavalieri 원리](cavalieri-principle.md)가 필요하다.
- 공간 채우기. 합동인 복사본으로 공간을 빈틈없이 채우는 다면체는 Dehn 불변량이 $0$ 이다. 정육면체는 공간을 채우고, 정사면체는 채우지 못한다.

[^1]: M. Aigner, G. M. Ziegler, *Proofs from THE BOOK*, 6th ed., Springer, 2018, "Hilbert's third problem: decomposing polyhedra" 장.
[^2]: M. Dehn, "Über den Rauminhalt", *Mathematische Annalen* 55 (1901), 465–478.

# 연관 문서

## 선수지식

- [볼록 다면체](convex-polytopes.md)
- [Wallace–Bolyai–Gerwien 정리](wallace-bolyai-gerwien.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #algebra #combinatorics
