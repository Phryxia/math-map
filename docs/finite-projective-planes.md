# 유한 사영평면

# 개요

**유한 사영평면(finite projective plane)** 은 점과 직선이 유한 개이고, 어느 두 점도 한 직선을 정하며 어느 두 직선도 한 점에서 만나는 결합 구조다. 원소 $3$ 개인 체의 좌표평면에는 점 $9$ 개와 직선 $12$ 개가 있지만, 기울기가 같은 직선끼리는 만나지 않는다. 기울기마다 무한원점을 하나씩 더하고 그 점들을 지나는 직선 하나를 더하면 점과 직선이 각각 $13$ 개인 유한 사영평면이 되고, 이 구성은 원소가 소수거듭제곱 개인 [유한체](finite-fields.md)마다 된다.

# 직관

$\mathbb F\_3$ 의 좌표평면을 본다. 점은 $(x,y)$ 아홉 개이고 직선은 $y = mx+b$ 꼴 아홉 개와 $x = c$ 꼴 세 개로 모두 열두 개다. 기울기가 다른 두 직선은 한 점에서 만나고, 같은 기울기의 직선끼리는 만나지 않는다. 직선을 기울기로 묶으면 네 개의 평행류가 나온다.

만나지 않는 쌍을 없앤다. 평행류마다 새 점을 하나 만들어 그 류의 직선 셋이 모두 그 점을 지나게 하고, 새 점 네 개를 모은 직선 하나를 더한다. 점과 직선이 각각 열세 개가 되고, 기울기가 같던 두 직선은 새 점에서 만난다. 점이 셋이던 원래 직선에 새 점 하나가 붙어 넷이 되고, 한 점을 지나는 직선도 넷이다.


# 정의

## 사영평면

점 집합 $\mathcal P$, 직선 집합 $\mathcal L$, 결합 관계가 다음 셋을 만족하면 **사영평면**이라 한다.

1. 서로 다른 두 점을 지나는 직선이 정확히 하나 있다.
2. 서로 다른 두 직선이 정확히 한 점에서 만난다.
3. 어느 셋도 한 직선 위에 있지 않은 네 점이 있다.

셋째 조건은 점이 한 직선에 몰려 있는 퇴화한 구조를 뺀다.

## 차수

사영평면의 모든 직선 위에는 같은 개수의 점이 있다. 두 직선 $\ell, m$ 위에 모두 없는 점 $P$ 를 잡으면, $\ell$ 의 점마다 $P$ 와 잇는 직선이 하나 있고 그 직선이 $m$ 과 한 점에서 만나므로 $\ell$ 의 점과 $m$ 의 점이 일대일로 대응한다. 그런 $P$ 는 셋째 공리의 네 점에서 찾는다. 한 직선은 그 네 점 가운데 둘까지만 지나므로, 네 점이 모두 $\ell$ 이나 $m$ 위에 있으면 $A,B$ 가 $\ell$ 위에, $C,D$ 가 $m$ 위에 있다. 그때 직선 $AC$ 와 직선 $BD$ 의 교점은 $\ell$ 위에도 $m$ 위에도 없다. $\ell$ 위에 있다면 직선 $AC$ 와 $\ell$ 의 교점인 $A$ 이고, 그러면 $A,B,D$ 가 한 직선 위에 놓여 셋째 공리에 어긋난다. $m$ 쪽도 같다. 직선 위 점의 개수에서 $1$ 을 뺀 $n$ 을 **차수** 라 한다. 직관 절의 열세 점 구조는 직선마다 점이 넷이라 차수가 $3$ 이다. 차수 $n$ 인 평면은 [조합적 설계](block-designs.md)의 말로 Steiner 계 $S(2, n+1, n^2+n+1)$ 이다.

# 성질

## 점과 직선의 개수

차수 $n$ 인 사영평면의 점과 직선은 각각 $n^2+n+1$ 개이고, 한 점을 지나는 직선은 $n+1$ 개다.

점 $P$ 와 $P$ 를 지나지 않는 직선 $\ell$ 을 잡는다. $P$ 를 지나는 직선은 $\ell$ 과 한 점에서 만나고 서로 다른 직선은 $\ell$ 의 다른 점에서 만나므로, $P$ 를 지나는 직선은 $\ell$ 위의 점과 일대일 대응해 $n+1$ 개다. $P$ 가 아닌 점은 $P$ 를 지나는 직선 가운데 정확히 하나 위에 있고 각 직선에는 $P$ 말고 점이 $n$ 개 있으므로 점은 $1 + (n+1)n$ 개다. 직선의 개수는 쌍대 논증으로 같다.

## 쌍대성

점과 직선을 맞바꾸고 결합 관계를 뒤집으면 세 공리가 그대로 성립한다. 이렇게 얻은 **쌍대 평면(dual plane)** 도 사영평면이고 차수가 같다. 사영평면에서 증명한 명제의 점과 직선을 바꾼 명제도 정리다.

## 체 위의 구성

$\mathbb F\_q$ 위의 3차원 벡터공간에서 1차원 부분공간을 점, 2차원 부분공간을 직선으로 삼으면 차수 $q$ 인 사영평면 $\mathrm{PG}(2,q)$ 를 얻는다. 점의 개수는 $(q^3-1)/(q-1) = q^2+q+1$ 이다. $q = 2$ 인 경우가 점 일곱 개의 Fano 평면이다.

## Desargues 정리와 좌표화

사영평면이 [Desargues 정리](desargues-theorem.md)를 만족하는 것과 어떤 나눗셈환 $D$ 에 대해 $\mathrm{PG}(2,D)$ 와 동형인 것이 동치다[^1].

유한 나눗셈환은 체이므로(Wedderburn 정리, Wedderburn's little theorem), 유한 평면에서는 Desargues 정리가 성립하는 것과 $\mathrm{PG}(2,q)$ 인 것이 동치다. Desargues 정리가 성립하지 않는 유한 평면이 있고 가장 작은 차수는 $9$ 다. 차수 $9$ 인 사영평면은 동형을 빼고 넷이며 그 가운데 셋이 Desargues 평면이 아니다.[^2]

## 존재하지 않는 차수

[Bruck–Ryser–Chowla 정리](bruck-ryser-chowla.md)에 따르면 차수 $n$ 인 사영평면이 존재하고 $n \equiv 1$ 또는 $2 \pmod 4$ 이면 $n = x^2+y^2$ 인 정수 $x, y$ 가 있다[^3].

결합행렬 $N$ 이 만족하는 $NN^{\top} = nI + J$ 를 [이차형식](quadratic-forms.md)의 동치로 바꾸고 Hasse–Minkowski 정리(Hasse–Minkowski theorem)를 적용한다.

이 조건이 $n = 6, 14, 21, 22$ 를 배제한다. $n = 10$ 은 조건을 통과하지만 부호 이론으로 탐색 범위를 줄인 계산기 증명이 존재하지 않음을 보였다.[^4] 알려진 사영평면의 차수는 전부 소수거듭제곱이고, 소수거듭제곱이 아닌 차수의 평면이 존재하는지는 미해결 문제다.[^5]

## 직교 Latin 방진과의 동치

R. C. Bose 에 따르면 차수 $n$ 인 사영평면이 존재하는 것과 크기 $n$ 인 서로 직교하는 [Latin 방진](latin-squares.md)이 $n-1$ 개 있는 것이 동치다.

평면에서 직선 하나를 빼면 $n^2$ 개 점과 $n+1$ 개 평행류가 남고, 두 평행류를 좌표축으로 쓰면 나머지가 방진을 준다.

# 활용

- 직교 Latin 방진의 최대 개수를 판정한다. $N(n) = n-1$ 인지 묻는 문제가 차수 $n$ 평면의 존재 문제와 같은 문제다.
- 결합행렬이 [오류정정부호](error-correcting-codes.md)를 준다. 차수 $n$ 평면의 직선을 부호어로 읽으면 길이 $n^2+n+1$ 이고 무게가 $n+1$ 인 부호가 되고, 차수 $10$ 의 비존재 증명이 이 부호의 무게 분포를 계산해 모순을 찾는다.
- 이분 결합 [그래프](graphs.md)가 길이 $4$ 인 순환을 갖지 않으면서 간선이 많은 그래프의 예다. 정점 $2(n^2+n+1)$ 개에 간선이 $(n^2+n+1)(n+1)$ 개이고, 이 개수가 길이 $4$ 인 순환을 갖지 않는 이분그래프의 [간선 수 상한](zarankiewicz-problem.md)을 상수배 안에서 달성한다.
- 사영평면의 자기동형군이 유한 단순군의 예를 준다. $\mathrm{PG}(2,q)$ 의 자기동형군은 $\mathrm{PGL}(3,q)$ 에 체 자기동형을 더한 것이다.

[^1]: O. Veblen and J. H. M. Wedderburn, "Non-Desarguesian and non-Pascalian geometries", *Transactions of the American Mathematical Society* 8 (1907), 379–388.

[^2]: C. W. H. Lam, G. Kolesova and L. Thiel, "A computer search for finite projective planes of order 9", *Discrete Mathematics* 92 (1991), 187–195.

[^3]: R. H. Bruck and H. J. Ryser, "The nonexistence of certain finite projective planes", *Canadian Journal of Mathematics* 1 (1949), 88–93.

[^4]: C. W. H. Lam, L. Thiel and S. Swiercz, "The non-existence of finite projective planes of order 10", *Canadian Journal of Mathematics* 41 (1989), 1117–1123.

[^5]: C. J. Colbourn and J. H. Dinitz (eds.), *Handbook of Combinatorial Designs*, 2nd ed., Chapman and Hall/CRC (2007), Part VII §2. 알려진 모든 유한 사영평면의 차수가 소수거듭제곱이라는 사실과 소수거듭제곱 추측이 미해결임을 명시한다.

# 연관 문서

## 선수지식

- [Latin 방진](latin-squares.md)

## 더 알아보기

- [Desargues 정리](desargues-theorem.md)
- [Zarankiewicz 문제](zarankiewicz-problem.md)

#combinatorics #algebra #field_theory
