# Krull–Schmidt 정리

# 개요

**Krull–Schmidt 정리(Krull–Schmidt theorem)** 는 길이가 유한한 가군을 더 쪼갤 수 없는 조각들의 직합으로 쓰는 방법이 조각의 순서와 동형을 빼면 하나뿐이라는 정리다. $N^2=0$ 인 $4\times 4$ 행렬 두 개가 같은 변환을 다른 기저로 적은 것인지 묻는 문제가 있다. 공간을 $N$ 이 보존하는 조각으로 잘게 쪼개면 조각마다 크기 $1$ 이나 $2$ 의 Jordan 블록이 남는데, 쪼개는 방법이 여럿이면 조각을 비교해도 답이 나오지 않는다.

Krull–Schmidt 정리는 쪼갠 결과가 하나로 정해진다는 것을 보장해서, 두 가군이 동형인지를 쪼갠 조각의 목록을 비교해 판정하게 한다.

# 직관

체 $k$ 위의 $4$ 차원 공간 $V$ 에 $N^2=0$ 인 선형변환 $N$ 이 있다. $V$ 를 $N$ 이 보존하는 부분공간의 직합으로 나눈다. $N e=0$ 인 벡터 $e$ 하나가 펼치는 직선은 그 자체로 조각이 된다.

$Ne\ne 0$ 인 $e$ 에 대해서는 $e$, $Ne$ 가 펼치는 평면이 조각이 되고, $N$ 은 이 평면에서 $e\mapsto Ne\mapsto 0$ 으로 움직인다. 이 평면은 $N$ 이 보존하는 두 직선으로 다시 나눌 수 없다.

$V$ 는 평면 조각 $a$ 개와 직선 조각 $b$ 개의 직합이고 $2a+b=4$ 다. 평면 조각마다 $N$ 의 상이 한 차원씩 생기므로 $a$ 는 $N$ 의 계수(rank)와 같다. 그래서 $a$ 와 $b$ 는 쪼개는 방법과 상관없이 $N$ 으로 정해지고, 두 행렬은 계수가 같을 때 정확히 같은 변환을 다른 기저로 적은 것이다.

이 계산은 조각의 수가 계수 하나로 읽혔기에 쉬웠다. 일반 가군에서는 이런 수가 바로 보이지 않는다. Krull–Schmidt 정리는 길이가 유한하면 어떤 가군이든 조각의 목록이 하나로 정해진다는 것을 보인다.

# 정의

## 직기약 가군

[가군](modules.md) $M\ne 0$ 이 $M=A\oplus B$ 로 쓰일 때마다 $A=0$ 이거나 $B=0$ 이면 $M$ 을 **직기약(indecomposable)** 이라 한다. $N$ 이 작용하는 공간을 $k\lbrack x\rbrack$ 가군으로 보면, 직관 절의 직선과 평면은 직기약이고 각각 $k$ 와 $k\lbrack x\rbrack/(x^2)$ 이다.

## 정리의 진술

[Artin 환](artinian-rings.md) 문서의 합성열 길이가 유한한 가군을 **유한 길이(finite length)** 가군이라 한다. Krull–Schmidt 정리는 다음 두 진술로 이뤄진다[^1].

유한 길이 가군 $M$ 은 직기약 가군의 유한 직합이다. $M=M_1\oplus\cdots\oplus M_m=N_1\oplus\cdots\oplus N_n$ 이 두 분해이고 모든 $M_i$, $N_j$ 가 직기약이면 $m=n$ 이고, 번호를 바꾸면 모든 $i$ 에서 $M_i\cong N_i$ 다.

직관 절에서는 $M_i$ 가 $k$ 와 $k\lbrack x\rbrack/(x^2)$ 가운데 하나이고, 둘의 개수가 $b$ 와 $a$ 다.

# 성질

## Fitting 보조정리

**Fitting 보조정리(Fitting's lemma)** 에 따르면, 유한 길이 가군 $M$ 의 자기준동형 $f$ 에 대해 충분히 큰 $r$ 을 잡으면 다음 직합 분해가 성립한다.

$$
M=\ker f^r\oplus\mathrm{im}\thinspace f^r
$$

$\ker f^r$ 은 $r$ 이 커질수록 늘고 $\mathrm{im}\thinspace f^r$ 은 줄며, 길이가 유한하므로 둘 다 어느 $r$ 에서 멈춘다. 멈춘 뒤에는 두 부분가군이 겹치지 않고 합이 $M$ 이 된다.

$M$ 이 직기약이면 두 성분 가운데 하나가 $0$ 이다. $\ker f^r=0$ 이면 $f$ 는 자기동형이고, $\mathrm{im}\thinspace f^r=0$ 이면 $f$ 는 멱영이다. 직관 절의 평면 $k\lbrack x\rbrack/(x^2)$ 에서 자기준동형은 $a+bx$ 를 곱하는 사상이고, $a\ne 0$ 이면 가역이며 $a=0$ 이면 제곱이 $0$ 이다.

## 국소 자기준동형환

가역이 아닌 원소 전체가 양쪽 아이디얼을 이루는 환을 국소환(local ring)이라 한다. Fitting 보조정리에 따라 직기약 유한 길이 가군의 자기준동형환 $\mathrm{End}(M)$ 은 국소환이다. 가역이 아닌 $f$, $g$ 의 합 $u$ 가 가역이라 하면 $u^{-1}f$ 는 가역이 아니므로 멱영이고, $1-u^{-1}f$ 는 역원 $1+u^{-1}f+(u^{-1}f)^2+\cdots$ 를 가진다. 이 합은 유한한 항에서 끝난다. 그런데 $1-u^{-1}f=u^{-1}g$ 는 가역이 아니므로 모순이다.

## 정리의 증명

증명은 $M=\bigoplus M_i=\bigoplus N_j$ 에서 $M_1$ 의 항등사상을 $N_j$ 를 거쳐 가는 사상들의 합으로 쓰는 데서 시작한다. $p_j$ 를 $N_j$ 위로 가는 사영, $q$ 를 $M_1$ 위로 가는 사영이라 하자. 그러면 $M_1$ 의 항등사상은 $p_j$ 를 $M_1$ 에 제한하고 $q$ 를 합성한 사상들을 모든 $j$ 에 걸쳐 더한 것이다. $\mathrm{End}(M_1)$ 이 국소환이므로 합이 가역인 이 항들 가운데 하나가 가역이다.

그 $j$ 에서 $M_1$ 이 $N_j$ 의 직합 성분과 동형이 되고, $N_j$ 가 직기약이므로 $M_1\cong N_j$ 다. 이 짝을 양쪽에서 떼어 내고 나머지에 같은 논증을 되풀이한다.

## 무한 길이 가군의 반례

길이가 무한하면 분해가 하나로 정해지지 않을 수 있다. $R=\mathbb Z\lbrack\sqrt{-5}\rbrack$ 에서 $\mathfrak p=(2,1+\sqrt{-5})$ 는 주 아이디얼이 아닌 직기약 $R$ 가군이고 $\mathfrak p^2=(2)$ 다. [Dedekind 정역](dedekind-domains.md)에서 성립하는 $I\oplus J\cong R\oplus IJ$ 로 다음 동형이 나온다.

$$
\mathfrak p\oplus\mathfrak p\cong R\oplus\mathfrak p^2\cong R\oplus R
$$

같은 가군 $R^2$ 이 서로 동형이 아닌 직기약 조각 $\mathfrak p$ 두 개와 $R$ 두 개로 갈린다.

# 활용

## Jordan 표준형의 유일성

체 위의 유한차원 공간과 선형변환 $T$ 는 $k\lbrack x\rbrack$ 위의 유한 길이 가군이다. 직기약 조각은 $k\lbrack x\rbrack/(p^e)$ 꼴이고, 대수적으로 닫힌 체에서는 $p=x-\lambda$ 여서 Jordan 블록 하나다. Krull–Schmidt 정리로 블록의 목록이 하나로 정해지는 것이 [Jordan 표준형](jordan-canonical-form.md)의 유일성이다.

## 표수 p 의 표현

$p$ 가 군의 위수를 나누는 표수 $p$ 의 체에서는 [군의 표현](group-representations.md)이 기약표현의 직합으로 갈라지지 않을 수 있다. $\mathbb F_p$ 위에서 위수 $p$ 의 순환군이 생성원 $g$ 를 다음 행렬로 보내는 표현은 직기약이지만 기약이 아니다.

$$
g\mapsto\begin{pmatrix}1&1\cr 0&1\end{pmatrix}
$$

첫째 좌표축은 보존되는 직선이지만 그 보충 직선 가운데 보존되는 것이 없다. 이 경우에도 [군환](group-rings.md) 위의 가군은 유한 길이이므로 직기약 조각의 목록은 하나로 정해지고, 표현의 분류는 직기약 표현의 분류가 된다.

## 유한군의 직곱

같은 논증을 정규부분군의 직곱에 쓰면, 유한군을 직기약 부분군의 직곱으로 쓰는 방법도 순서와 동형을 빼면 하나뿐이다. 이것을 Remak–Krull–Schmidt 정리(Remak–Krull–Schmidt theorem)라 한다.

[^1]: T. Y. Lam, *A First Course in Noncommutative Rings*, 2nd ed., Graduate Texts in Mathematics 131, Springer, 2001, §19.

# 연관 문서

## 선수지식

- [Artin 환](artinian-rings.md)

## 더 알아보기

아직 연결한 문서가 없다.

#ring_theory #algebra #linear_algebra
