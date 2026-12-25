# Latin 방진

# 개요

**Latin 방진(Latin square)** 은 $n\times n$ 칸에 기호 $n$ 개를 각 행과 각 열에 한 번씩 오도록 채운 표다. 스도쿠의 완성된 판은 각 행과 열에 $1$ 부터 $9$ 까지가 한 번씩 오므로 Latin 방진이다. 장교 $36$ 명을 계급 $6$ 개와 연대 $6$ 개가 모두 한 번씩 짝지어지도록 $6\times 6$ 으로 세울 수 있는지 묻는 Euler 의 문제는, 겹쳐도 짝이 겹치지 않는 Latin 방진 두 개를 찾는 문제다. Latin 방진의 이론은 그런 짝이 $n=2,6$ 에서만 없음을 보이고, 이런 방진을 실험 설계와 사영평면 구성에 쓴다.

# 직관

밭을 $n \times n$ 구획으로 나누어 비료 $n$ 종을 시험한다. 토양은 남북으로 비옥도가 다르고 동서로 배수가 다르므로, 한 비료를 한 행에 몰아 주면 수확량의 차이가 비료 때문인지 땅 때문인지 가릴 수 없다. 각 비료가 모든 행에 한 번, 모든 열에 한 번 오도록 배치하면 비료마다 좋은 행과 나쁜 행을 똑같이 한 번씩 받는다. $n=3$ 에서 비료를 $A, B, C$ 라 하면 다음이 그런 배치다.

| | 1열 | 2열 | 3열 |
| --- | --- | --- | --- |
| 1행 | $A$ | $B$ | $C$ |
| 2행 | $B$ | $C$ | $A$ |
| 3행 | $C$ | $A$ | $B$ |

살충제 $\alpha, \beta, \gamma$ 를 함께 시험하려면 비료와 살충제의 조합이 치우치지 않도록 아홉 칸에 $(A,\alpha), (A,\beta), \dots, (C,\gamma)$ 아홉 쌍이 각각 한 번씩 오게 겹친다. 살충제를 $\alpha\beta\gamma$, $\gamma\alpha\beta$, $\beta\gamma\alpha$ 순으로 행마다 놓으면 아홉 쌍이 모두 한 번씩 나온다. $n=2$ 에서는 배치가 $AB/BA$ 와 $\alpha\beta/\beta\alpha$ 두 가지뿐이라 어느 쌍을 겹쳐도 네 칸에 두 종류의 쌍만 나온다.

Euler 는 $n=6$ 에서도 되지 않으리라 보고 $n$ 이 $4$ 로 나눈 나머지가 $2$ 이면 항상 안 된다고 추측했다. 이 Euler 추측(Euler's conjecture)은 $n=6$ 에서만 맞고 $n=10$ 부터는 틀리다.

# 정의

## Latin 방진

기호 집합 $\lbrace 1,\dots,n\rbrace$ 의 원소를 $n \times n$ 배열에 채워 각 행과 각 열에 모든 기호가 정확히 한 번씩 나타나게 한 것을 크기 $n$ 의 **Latin 방진** 이라 한다. 직관 절의 비료 배치에서 $A,B,C$ 를 $1,2,3$ 으로 바꾸면 행이 $123$, $231$, $312$ 인 크기 $3$ 의 Latin 방진이다.

행과 열을 원소로, 칸의 기호를 곱으로 읽으면 Latin 방진은 유한 준군(quasigroup)의 곱셈표와 같다. 군의 곱셈표는 언제나 Latin 방진이고, 위의 크기 $3$ 방진은 $0,1,2$ 로 다시 이름 붙이면 $\mathbb Z/3$ 의 덧셈표다. 그 역은 성립하지 않는다.

## 직교성

크기 $n$ 인 두 Latin 방진 $L, L'$ 이 **직교(orthogonal)** 한다는 것은 쌍 $(L_{ij}, L'\_{ij})$ 가 $n^2$ 개 칸에서 서로 다른 값을 갖는다는 뜻이다. 곧 가능한 기호쌍 $n^2$ 개가 각각 한 번씩 나타난다. 직관 절의 비료 방진과 살충제 방진 $\alpha\beta\gamma/\gamma\alpha\beta/\beta\gamma\alpha$ 는 직교하고, $n=2$ 의 두 방진은 직교하지 않는다.

어느 두 개도 서로 직교하는 방진들의 모임을 **MOLS(mutually orthogonal Latin squares)** 라 하고, 크기 $n$ 에서 가능한 최대 개수를 $N(n)$ 으로 쓴다. 직관 절의 두 방진에서 $N(3)\ge 2$ 이고, $N(2)=1$ 이다.

# 성질

## 개수의 상한

정리. $n \ge 2$ 이면 $N(n) \le n-1$ 이다.

방진마다 기호의 이름을 바꿔 첫 행을 모두 $1,2,\dots,n$ 으로 맞춘다. 이름을 바꿔도 직교성은 그대로다. 이제 어느 두 방진을 겹쳐도 첫 행에서 쌍 $(1,1),(2,2),\dots,(n,n)$ 이 이미 한 번씩 나온다. 그래서 두 방진의 $(2,1)$ 칸에 같은 기호 $s$ 가 있으면 쌍 $(s,s)$ 가 두 번 나와 직교성이 깨지고, $(2,1)$ 칸의 기호는 방진마다 달라야 한다. 그 칸은 첫 열에 있으므로 $(1,1)$ 칸의 $1$ 은 올 수 없고, 올 수 있는 기호는 $n-1$ 가지다.

## 사영평면과의 동치

정리(Bose)[^1]. $N(n) = n-1$ 인 것과 차수 $n$ 인 [유한 사영평면](finite-projective-planes.md)이 존재하는 것이 동치다.

사영평면의 한 직선을 무한원 직선(line at infinity)으로 삼아 빼면 $n^2$ 개 점이 남고, 남은 직선들이 무한원 직선과 만나는 점에 따라 $n+1$ 개 평행류(parallel class)로 나뉜다. 두 평행류를 행과 열의 좌표로 쓰고 나머지 $n-1$ 개 평행류가 각각 하나의 Latin 방진을 준다. 서로 다른 평행류의 직선이 꼭 한 점에서 만나므로 방진들이 직교한다.

$n$ 이 소수거듭제곱이면 [유한체](finite-fields.md) $\mathbb F_n$ 위에서 $L^{(a)}\_{ij} = ai + j$ 로 두어 $a \neq 0$ 마다 방진을 얻고, 이들이 서로 직교하므로 $N(n) = n-1$ 이다. $n=3$ 에서 $a=1$ 은 직관 절의 비료 방진, $a=2$ 는 살충제 방진이다.

## Euler 추측의 반증

정리(Bose–Shrikhande–Parker)[^2]. $n \neq 2, 6$ 이면 $N(n) \ge 2$ 다.

$n = 6$ 이 불가능한 것은 Tarry 가 경우를 나누어 확인했다.[^3] 나머지 $n \equiv 2 \pmod 4$ 에서는 $n = 10$ 의 직교쌍을 직접 구성한 뒤, 작은 방진에서 큰 방진을 만드는 곱 구성과 부분 방진 교체를 써서 모든 $n \ge 10$ 을 덮는다.

$N(n)$ 은 $n$ 이 커지면 함께 커진다. 알려진 하한은 $n$ 이 충분히 크면 $N(n) \ge n^{1/14.8}$ 이다.[^4]

# 활용

- 실험계획법(design of experiments)의 Latin 방진 설계가 두 방향의 방해 요인을 통제한다. 직교하는 방진을 겹치면 요인을 하나 더 통제하고, 이 설계가 Graeco-Latin 방진 설계다.
- [오류정정부호](error-correcting-codes.md)와 대응한다. 크기 $n$ 의 MOLS $k$ 개가 길이 $k+2$, 최소거리 $k+1$ 인 $n$ 진 MDS(maximum distance separable) 부호와 같은 대상이다.
- [조합적 설계](block-designs.md)의 구성 재료다. 횡단 설계(transversal design)를 MOLS 로 만들고, 거기서 균형 불완전 블록 설계(balanced incomplete block design)를 얻는다.
- 스도쿠는 크기 $9$ 의 Latin 방진에 $3 \times 3$ 상자 조건을 더한 것이다. 상자 조건이 있는 방진의 개수를 세는 문제가 조합적 열거의 예제가 된다.

[^1]: R. C. Bose, "On the application of the properties of Galois fields to the problem of construction of hyper-Graeco-Latin squares", *Sankhyā* 3 (1938), 323–338.

[^2]: R. C. Bose, S. S. Shrikhande, and E. T. Parker, "Further results on the construction of mutually orthogonal Latin squares and the falsity of Euler's conjecture", *Canadian Journal of Mathematics* 12 (1960), 189–203.

[^3]: G. Tarry, "Le problème des 36 officiers", *Comptes Rendus de l'Association Française pour l'Avancement des Sciences* 29 (1900), 170–203.

[^4]: T. Beth, "Eine Bemerkung zur Abschätzung der Anzahl orthogonaler lateinischer Quadrate mittels Siebverfahren", *Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg* 53 (1983), 284–288.

# 연관 문서

## 선수지식

- [조합적 설계](block-designs.md)

## 더 알아보기

- [유한 사영평면](finite-projective-planes.md)
- [Damm 알고리즘](damm-algorithm.md)

#combinatorics #statistics #algebra
