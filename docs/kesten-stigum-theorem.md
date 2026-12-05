# Kesten–Stigum 정리

# 개요

**Kesten–Stigum 정리(Kesten–Stigum theorem)** 는 살아남은 분지과정의 개체 수가 평균 자손 수 $m$ 의 거듭제곱 $m^n$ 의 양의 상수배로 자라는지를 자손 수 분포 하나의 조건으로 판정하는 정리다. 대부분의 개체는 자손을 한두 명 낳지만 아주 드물게 엄청난 수를 낳는 분포에서는, 평균이 $2$ 이어도 살아남은 가계가 $2^n$ 보다 눈에 띄게 느리게 자랄 수 있다. 정리는 그 경계가 $\mathbb E\lbrack\xi\log\xi\rbrack$ 의 유한성임을 보이고, 증명은 가계도 하나를 따라가는 측도변환으로 한다.

# 직관

[분지과정](branching-processes.md)에서 $W_n=Z_n/m^n$ 은 음이 아닌 martingale 이라 극한 $W$ 가 있다. 자손 수의 분산이 유한하면 $W$ 는 평균이 $1$ 이고 생존하는 가계에서 양수다. 분산이 무한하면 이 논법이 쓰이지 않는다.

세대 $n$ 에 개체가 대략 $m^n$ 명 있으면, 다음 세대의 개체 수는 대수의 법칙으로 대략 $m^{n+1}$ 이다. 이 어림이 깨지는 것은 한 개체가 혼자서 세대 전체와 맞먹는 $m^n$ 명 이상을 낳을 때다. 세대 $n$ 에서 다음 세대로 가는 개체 가운데 이런 큰 가족에서 나오는 몫은 대략 $\mathbb E\lbrack\xi\thinspace;\thinspace\xi\gt m^n\rbrack/m$ 이다.

이 몫을 모든 세대에 걸쳐 더하면 $\xi$ 가 $m^n$ 보다 큰 $n$ 의 개수가 대략 $\log\xi/\log m$ 이므로 다음과 같다.

$$\sum_n\mathbb E\lbrack\xi\thinspace;\thinspace\xi\gt m^n\rbrack\approx\frac{\mathbb E\lbrack\xi\log\xi\rbrack}{\log m}$$

이 합이 유한하면 큰 가족이 만드는 어긋남이 쌓여도 유한하고, 무한하면 어긋남이 쌓여 $W_n$ 이 $0$ 으로 간다. $p_k$ 가 $k\ge 3$ 에서 $1/(k^2(\log k)^2)$ 의 상수배인 분포는 $\mathbb E\lbrack\xi\rbrack\lt\infty$ 이지만 $\mathbb E\lbrack\xi\log\xi\rbrack=\infty$ 다.

# 정의

자손 수 $\xi$ 의 분포를 $p_k$, 평균을 $m=\mathbb E\lbrack\xi\rbrack$ 이라 하고 $1\lt m\lt\infty$ 라 하자. $Z_n$ 이 분지과정 문서의 Galton–Watson 과정이면 $W_n=Z_n/m^n$ 은 음이 아닌 [martingale](martingales.md)이므로 거의 확실하게 수렴한다. 그 극한을 $W$ 라 한다.

$$W=\lim_{n\to\infty}\frac{Z_n}{m^n}$$

직관 절의 조건은 $\mathbb E\lbrack\xi\log^+\xi\rbrack\lt\infty$ 다. $\log^+x=\max(\log x,0)$ 이고, 이 조건을 **$L\log L$ 조건($L\log L$ condition)** 이라 한다.

# 성질

## 정리

정리(Kesten–Stigum)[^1]. $1\lt m\lt\infty$ 이면 다음 둘 가운데 하나가 성립한다.

- $\mathbb E\lbrack\xi\log^+\xi\rbrack\lt\infty$ 이면 $\mathbb E\lbrack W\rbrack=1$ 이고, 거의 확실하게 $\lbrace W\gt 0\rbrace$ 은 생존 사건과 같다.
- $\mathbb E\lbrack\xi\log^+\xi\rbrack=\infty$ 이면 $W=0$ 이 거의 확실하게 성립한다.

두 번째 경우에도 생존 사건에서 $Z_n\to\infty$ 이다. 그때는 $m^n$ 대신 $c_{n+1}/c_n\to m$ 인 다른 상수열 $c_n$ 으로 나누면 양의 극한이 나온다. 이것이 Seneta–Heyde 정리다.

## 크기 치우친 나무

증명은 Lyons–Pemantle–Peres 의 방법을 따른다[^2]. 자손 수가 $k$ 일 확률을 $kp_k/m$ 으로 바꾼 분포를 **크기 치우친 분포(size-biased distribution)** 라 하고 $\hat\xi$ 로 쓴다. **크기 치우친 나무(size-biased tree)** 는 뿌리에서 시작하는 줄기(spine) 하나를 두고, 줄기 위의 개체는 $\hat\xi$ 만큼 낳아 그중 하나를 고르게 골라 줄기를 잇고, 줄기 밖의 개체는 원래 분포로 낳는 나무다.

이 나무의 분포 $\hat P$ 는 세대 $n$ 까지 보면 원래 분포 $P$ 에 $W_n$ 을 곱한 것이다. 그래서 [Radon–Nikodym 정리](radon-nikodym.md)의 분해로 다음 두 동치가 성립한다.

- $\mathbb E\lbrack W\rbrack=1$ 인 것은 $\hat P$ 에서 $\limsup_n W_n\lt\infty$ 가 거의 확실한 것과 동치다.
- $P$ 에서 $W=0$ 이 거의 확실한 것은 $\hat P$ 에서 $\limsup_n W_n=\infty$ 가 거의 확실한 것과 동치다.

## 증명의 요지

$\hat P$ 에서 세대 $k$ 의 줄기 개체가 낳은 수를 $\hat\xi_k$ 라 하면, 줄기 밖의 형제들이 만드는 부분은 원래 분지과정이라 그 기여가 평균으로 유한하다. 따라서 $W_n$ 이 유계인지는 $\sum_k\hat\xi_k/m^k$ 이 유한한지로 정해진다.

$\mathbb E\lbrack\log^+\hat\xi\rbrack=\mathbb E\lbrack\xi\log^+\xi\rbrack/m$ 이다. 이것이 유한하면 [Borel–Cantelli 보조정리](borel-cantelli.md)로 모든 $\varepsilon\gt 0$ 에서 결국 $\hat\xi_k\le e^{\varepsilon k}$ 이므로 합이 유한하다. 무한하면 같은 보조정리의 역으로 $\hat\xi_k\gt m^{2k}$ 인 $k$ 가 무한히 많아 합이 무한하다. 앞 절의 두 동치가 정리의 두 경우를 준다.

# 활용

- 분지과정의 성장률. 자손 수에 2차 적률이 없어도 $L\log L$ 조건만 있으면 살아남은 가계의 개체 수가 $Wm^n$ 으로 자란다.
- [분지 무작위 걷기](branching-random-walk.md)와 [다형 분지과정](multitype-branching-processes.md). 줄기를 따라가는 같은 측도변환이 분지 무작위 걷기의 덧셈 martingale 의 극한이 양수인 조건(Biggins 정리)과 여러 형의 분지과정의 Kesten–Stigum 정리를 준다.
- [나무 위의 재구성 문제](tree-reconstruction.md). 뿌리의 정보가 깊은 세대의 잎까지 남는지를 묻는 문제에서 Kesten–Stigum 경계 $m\lambda^2=1$ 이 같은 이름으로 쓰인다. 여기서 $\lambda$ 는 한 세대마다 정보를 옮기는 [Markov 연쇄](markov-chains.md)의 두 번째 고윳값이다.

[^1]: H. Kesten, B. P. Stigum, *A limit theorem for multidimensional Galton–Watson processes*, Ann. Math. Statist. **37** (1966), 1211–1223.

[^2]: R. Lyons, R. Pemantle, Y. Peres, *Conceptual proofs of L log L criteria for mean behavior of branching processes*, Ann. Probab. **23** (1995), 1125–1138.

# 연관 문서

## 선수지식

- [분지과정](branching-processes.md)

## 더 알아보기

- [다형 분지과정](multitype-branching-processes.md)
- [분지 무작위 걷기](branching-random-walk.md)

#probability #combinatorics
