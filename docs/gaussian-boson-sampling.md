# Gauss 보손 표본추출

# 개요

**Gauss 보손 표본추출(Gaussian boson sampling)** 은 광자를 하나씩 넣는 대신 압착된 빛(squeezed light)을 광학 회로에 넣고, 각 출구에서 센 광자 수의 분포에서 표본을 뽑는 문제다. [보손 표본추출](boson-sampling.md)에는 광자를 정확히 하나씩 내는 광원이 여러 개 필요한데, 그런 광원은 광자를 정해진 때에 내지 못해 광자 수를 늘리기 어렵다. 압착된 빛은 광자를 언제나 짝수 개씩 내는 광원으로 쉽게 만들어지고, 이것을 회로에 넣으면 출력 확률이 [영구식](permanent.md) 대신 [Hafnian](hafnian.md)으로 적혀 같은 꼴의 계산 어려움이 남는다.

# 직관

광자를 짝수 개씩만 내는 광원 두 개를 반투명 거울의 두 입구에 넣는다. 광원 하나는 광자를 $0$ 개, $2$ 개, $4$ 개 내는 확률이 $0.866$, $0.108$, $0.020$ 이고, 두 광원은 같은 세기에 반대 위상이다. 거울을 지난 뒤 두 출구의 광자 수를 센다.

출구 1 에 광자 $2$ 개, 출구 2 에 $0$ 개가 나오는 일은 일어나지 않는다. 출구의 광자 수는 언제나 $(0,0)$, $(1,1)$, $(2,2)$ 처럼 같고, 그 확률은 다음과 같다.

| 출구의 광자 수 | (0,0) | (1,1) | (2,2) | (3,3) |
| --- | --- | --- | --- | --- |
| 확률 | $3/4$ | $3/16$ | $3/64$ | $3/256$ |

각 광원은 광자를 짝으로 낸다. 광원 하나만 넣으면 한 짝의 두 광자가 한 출구로 함께 나오는 일도 생긴다. 반대 위상의 두 광원을 함께 넣으면 그런 경우의 진폭이 서로 지워져, 두 출구의 광자 수가 언제나 같아진다. 광원과 회로가 커지면 어느 출구 배치가 얼마의 확률로 나오는지는 광자를 짝짓는 방법을 모두 더해야 정해지고, 그 합이 hafnian 이다.

# 정의

## 압착 진공

보손 표본추출에서처럼 모드 하나에 광자 $k$ 개가 있는 상태를 $y^k/\sqrt{k!}$ 로 적는다. $-1\lt t\lt 1$ 에 대해 다음 상태를 매개변수 $t$ 인 **압착 진공(squeezed vacuum)** 이라 한다.

$$
(1-t^2)^{1/4}\exp\Big(\frac{t}{2}y^2\Big)=(1-t^2)^{1/4}\sum\_{k\ge 0}\frac{t^k}{2^kk!}y^{2k}
$$

광자 수는 짝수뿐이고, $2k$ 개일 확률은 $\sqrt{1-t^2}\thinspace t^{2k}(2k)!/(4^k(k!)^2)$ 이다. $t=1/2$ 이면 광자 $0$ 개, $2$ 개, $4$ 개의 확률이 $\sqrt{3}/2\approx 0.866$, $\sqrt 3/16\approx 0.108$, $0.020$ 이고, 직관 절의 광원이 이것이다. $t\lt 0$ 은 같은 세기의 빛을 위상만 뒤집은 것이다. 물리에서는 $\vert t\vert=\tanh r$ 로 두고 $r$ 을 압착 매개변수(squeezing parameter)라 한다.

## Gauss 보손 표본추출 문제

모드 $m$ 개에 매개변수 $t\_1,\dots,t\_m$ 인 압착 진공을 넣고 $m\times m$ 유니터리 $U$ 인 선형 광학 회로를 지나게 한 뒤, 모드마다 광자 수 $s\_j$ 를 센다. $t\_j$ 와 $U$ 를 받아 출력 배치 $s=(s\_1,\dots,s\_m)$ 의 분포에서 표본을 뽑는 문제를 **Gauss 보손 표본추출 문제(Gaussian boson sampling problem)** 라 한다[^1]. 회로가 각 변수를 $y\_i\mapsto\sum\_jU\_{ji}y\_j$ 로 바꾸므로 출력 상태는 다음과 같다.

$$
\prod\_{j=1}^{m}(1-t\_j^2)^{1/4}\cdot\exp\Big(\frac12 y^{\mathsf T}By\Big),\qquad B=U\thinspace\mathrm{diag}(t\_1,\dots,t\_m)\thinspace U^{\mathsf T}
$$

직관 절은 $m=2$, $t\_1=1/2$, $t\_2=-1/2$ 이고 $U$ 가 보손 표본추출의 반투명 거울 행렬인 경우다. 이때 $B$ 는 대각 성분이 $0$ 이고 비대각 성분이 $1/2$ 인 행렬이고, 출력 상태는 $\tfrac{\sqrt 3}2\exp(\tfrac12 y\_1y\_2)$ 다. 지수에 $y\_1y\_2$ 만 있으므로 두 출구의 광자 수는 언제나 같다.

# 성질

## 출력 확률의 hafnian 공식

$B$ 에서 $j$ 행과 $j$ 열을 $s\_j$ 번씩 되풀이해 만든 대칭행렬을 $B\_s$ 라 하면

$$
\Pr\lbrack s\rbrack=\prod\_{j=1}^{m}(1-t\_j^2)^{1/2}\cdot\frac{\vert\mathrm{haf}\thinspace B\_s\vert^2}{s\_1!\cdots s\_m!}
$$

이다[^1][^6]. $s\_1+\dots+s\_m$ 이 홀수이면 확률은 $0$ 이다. 위 식의 $\prod(1-t\_j^2)^{1/2}$ 는 물리 표기의 $1/\prod\cosh r\_j$ 와 같다.

증명의 요지. $s\_1+\dots+s\_m=2k$ 로 두고, 광자 자리 $p=1,\dots,2k$ 마다 그 자리가 속한 모드 $j(p)$ 를 정하면 $B\_s$ 의 $(p,q)$ 성분은 $B\_{j(p)j(q)}$ 다. $\partial\_j$ 를 $y\_j$ 에 대한 편미분이라 하면, 단항식 $y\_1^{s\_1}\cdots y\_m^{s\_m}$ 의 계수는 $\partial\_1^{s\_1}\cdots\partial\_m^{s\_m}\exp(\tfrac12 y^{\mathsf T}By)$ 를 $y=0$ 에서 계산해 $s\_1!\cdots s\_m!$ 로 나눈 값이다. 지수의 이차식은 $y=0$ 에서 값과 일차 미분이 $0$ 이고 이차 미분이 $B$ 의 성분이므로, 미분 $2k$ 개를 쌍 $k$ 개로 나누고 자리 $p,q$ 의 쌍마다 $B\_{j(p)j(q)}$ 를 곱한 항만 남는다. 그 합이 $\mathrm{haf}\thinspace B\_s$ 이므로 계수는 $\mathrm{haf}\thinspace B\_s/(s\_1!\cdots s\_m!)$ 이다. 기저 단항식의 크기 $\sqrt{s\_1!\cdots s\_m!}$ 을 곱해 진폭을 얻고 제곱한다.

직관 절에서 $s=(1,1)$ 이면 $B\_s=B$ 이고 $\mathrm{haf}\thinspace B\_s=\tfrac12$ 이므로 확률은 $\tfrac34\cdot\tfrac14=\tfrac3{16}$ 이다. $s=(2,0)$ 이면 $B\_s$ 의 성분이 모두 $B\_{11}=0$ 이어서 확률이 $0$ 이다. 한 모드에서 $t\_1=t$ 이고 $s=(2k)$ 이면 $B\_s$ 의 성분이 모두 $t$ 라 $\mathrm{haf}\thinspace B\_s=(2k-1)(2k-3)\cdots 1\cdot t^k$ 이고, 압착 진공의 확률이 다시 나온다.

## 그래프의 부호화

모든 복소 대칭행렬 $B$ 는 유니터리 $U$ 와 음 아닌 대각행렬 $D$ 로 $B=UDU^{\mathsf T}$ 꼴로 분해된다. 이것을 [Takagi 분해](takagi-factorization.md)라 한다. 그래서 그래프의 인접 행렬 $A$ 에 작은 양수 $c$ 를 곱해 특이값을 $1$ 미만으로 만들면 $B=cA$ 가 되도록 $t\_j$ 와 $U$ 를 고를 수 있다.

출력에서 광자가 모드마다 많아야 하나인 배치 $s$ 는 정점 부분집합 $S$ 와 같다. 이때 $B\_s=cA\_S$ 이고 $\mathrm{haf}\thinspace A\_S$ 는 $S$ 가 유도하는 부분그래프의 완전 [매칭](matchings.md)의 수이므로, 다음이 성립한다.

$$
\Pr\lbrack S\rbrack\propto c^{\vert S\vert}\big(\text{$S$ 가 유도하는 부분그래프의 완전 매칭 수}\big)^2
$$

## 고전적 어려움

hafnian 계산은 #P 완전이므로 출력 확률을 정확히 계산하기는 어렵다[^1]. 보손 표본추출의 Aaronson–Arkhipov 논증을 영구식 대신 hafnian 으로 옮기고 hafnian 판 두 추측을 가정하면, 근사 Gauss 보손 표본추출을 고전 다항시간에 흉내 낼 때 다항 계층이 무너진다[^1][^6].

광자 수를 세지 못하고 광자가 왔는지만 알리는 검출기를 쓰면 출력 확률은 hafnian 대신 [토론토니안](torontonian.md)이라는 다른 행렬 함수로 적힌다[^2].

# 활용

- 양자 우위 실험. 광학 실험 하나는 압착 진공 $50$ 개를 모드 $100$ 개의 회로에 넣고 광자가 왔는지만 알리는 검출기로 검출 신호(click)를 최대 $76$ 개 얻었다[^3].
- 밀집 부분그래프 찾기. 그래프의 부호화로 표본을 뽑으면 완전 매칭이 많은 부분그래프가 자주 나와, 간선이 많은 부분그래프를 찾는 무작위 탐색과 담금질 기법(simulated annealing)에서 균등한 무작위 선택 대신 쓴다[^4].
- 분자의 진동 스펙트럼. 분자가 전자 상태를 바꿀 때 진동 상태 사이의 전이 확률인 Franck–Condon 인자(Franck–Condon factor)는, 압착되고 변위된 빛을 선형 광학 회로에 넣었을 때의 출력 확률과 같다. 그래서 그 표본으로 스펙트럼을 어림한다[^5]. 변위가 있으므로 이 확률은 hafnian 이 아니라 고리가 있는 그래프의 완전 매칭 수인 loop hafnian 으로 적힌다[^7].

[^1]: C. S. Hamilton, R. Kruse, L. Sansoni, S. Barkhofen, C. Silberhorn, I. Jex, Gaussian boson sampling, *Physical Review Letters* 119 (2017), 170501, DOI 10.1103/PhysRevLett.119.170501, arXiv:1612.01199.
[^2]: N. Quesada, J. M. Arrazola, N. Killoran, Gaussian boson sampling using threshold detectors, *Physical Review A* 98 (2018), 062322, DOI 10.1103/PhysRevA.98.062322, arXiv:1807.01639.
[^3]: H.-S. Zhong et al., Quantum computational advantage using photons, *Science* 370 (2020), no. 6523, 1460–1463, DOI 10.1126/science.abe8770, arXiv:2012.01625.
[^4]: J. M. Arrazola, T. R. Bromley, Using Gaussian boson sampling to find dense subgraphs, *Physical Review Letters* 121 (2018), 030503, DOI 10.1103/PhysRevLett.121.030503, arXiv:1803.10730.
[^5]: J. Huh, G. G. Guerreschi, B. Peropadre, J. R. McClean, A. Aspuru-Guzik, Boson sampling for molecular vibronic spectra, *Nature Photonics* 9 (2015), 615–620, DOI 10.1038/nphoton.2015.153, arXiv:1412.8427.
[^6]: R. Kruse, C. S. Hamilton, L. Sansoni, S. Barkhofen, C. Silberhorn, I. Jex, Detailed study of Gaussian boson sampling, DOI 10.1103/PhysRevA.100.032326, arXiv:1801.07488.
[^7]: N. Quesada, Franck-Condon factors by counting perfect matchings of graphs with loops, DOI 10.1063/1.5086387, arXiv:1811.09597.

# 연관 문서

## 선수지식

- [보손 표본추출](boson-sampling.md)
- [Hafnian](hafnian.md)

## 더 알아보기

- [토론토니안](torontonian.md)

#computation #complexity #combinatorics
