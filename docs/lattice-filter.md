# 격자 필터

# 개요

**격자 필터(lattice filter)** 는 [Levinson–Durbin 알고리즘](levinson-durbin-algorithm.md)의 반사계수만으로 예측오차를 한 단씩 계산하는 필터 구조다. 지난 값 2 개로 다음 값을 맞히는 예측기를 지난 값 3 개로 바꾸면, 가중치를 그대로 쓰는 필터는 가중치를 모두 새로 받아야 한다. 격자 필터는 단 하나를 뒤에 덧붙이고 앞의 단은 그대로 둔다.

# 직관

Levinson–Durbin 알고리즘 문서의 직관 절에서 자기상관이 $r=(1,1/2,1/2)$ 이면 반사계수는 $k_1=1/2$, $k_2=1/3$ 이다. 차수 1 의 예측오차는 $x\lbrack n\rbrack-x\lbrack n-1\rbrack/2$ 이고, 차수 2 의 예측오차는 $x\lbrack n\rbrack$ 에서 $x\lbrack n-1\rbrack/3$ 과 $x\lbrack n-2\rbrack/3$ 을 뺀 것이다. 차수를 올리면 $x\lbrack n-1\rbrack$ 의 가중치가 $1/2$ 에서 $1/3$ 으로 바뀐다.

차수 $m$ 의 $j$ 번째 가중치를 $a_{m,j}$ 라 하자. 가중치의 갱신 $a_{2,1}=a_{1,1}-k_2a_{1,1}$ 에서 $k_2$ 에 곱해지는 것은 차수 1 의 가중치를 거꾸로 놓은 것이다. 그래서 차수 1 의 오차와 함께, 같은 가중치를 거꾸로 써서 $x\lbrack n-1\rbrack$ 을 $x\lbrack n\rbrack$ 으로 맞힌 오차 $x\lbrack n-1\rbrack-x\lbrack n\rbrack/2$ 를 계산해 둔다. 이 둘째 오차를 한 칸 늦춘 것에 $k_2$ 를 곱해 첫째 오차에서 빼면 차수 2 의 오차가 된다.

$x$ 가 $n=0$ 에서만 $1$ 인 수열이면 첫째 오차는 $(1,-1/2)$, 둘째 오차는 $(-1/2,1)$ 이다. 둘째를 한 칸 늦추면 $(0,-1/2,1)$ 이고, 다음 등식의 결과가 차수 2 의 가중치와 맞는다.

$$
\Bigl(1,-\frac12,0\Bigr)-\frac13\Bigl(0,-\frac12,1\Bigr)=\Bigl(1,-\frac13,-\frac13\Bigr)
$$

아래 그림이 이 네 수열이다.

![차례로 f₁ 은 n=0,1 에서 1 과 -1/2, b₁ 은 -1/2 과 1, f₂ 는 n=0,1,2 에서 1, -1/3, -1/3, b₂ 는 -1/3, -1/3, 1 인 막대 그림 넷](figures/lattice-filter-impulse-responses.svg)

# 정의

## 전방 오차와 후방 오차

$a_{m,1},\dots,a_{m,m}$ 을 차수 $m$ 의 예측 가중치라 한다. 다음 두 수열을 각각 차수 $m$ 의 **전방 예측오차(forward prediction error)** 와 **후방 예측오차(backward prediction error)** 라 한다.

$$
\begin{gathered}
f_m\lbrack n\rbrack=x\lbrack n\rbrack-\sum a_{m,j}x\lbrack n-j\rbrack\cr
b_m\lbrack n\rbrack=x\lbrack n-m\rbrack-\sum a_{m,j}x\lbrack n-m+j\rbrack
\end{gathered}
$$

두 합은 $j=1$ 부터 $m$ 까지 걸친다. 전방 오차는 지난 $m$ 개로 $x\lbrack n\rbrack$ 을 맞힌 오차이고, 후방 오차는 그 뒤의 $m$ 개 $x\lbrack n-m+1\rbrack,\dots,x\lbrack n\rbrack$ 으로 $x\lbrack n-m\rbrack$ 을 맞힌 오차다. 직관 절의 그림에서 $f_1,b_1,f_2,b_2$ 가 이것이다.

## 격자 필터

$f_0\lbrack n\rbrack=b_0\lbrack n\rbrack=x\lbrack n\rbrack$ 에서 시작해 $m=1,\dots,p$ 에 대해 다음 두 값을 계산하는 구조를 차수 $p$ 의 **격자 필터** 라 한다[^1].

$$
\begin{gathered}
f_m\lbrack n\rbrack=f_{m-1}\lbrack n\rbrack-k_m\thinspace b_{m-1}\lbrack n-1\rbrack\cr
b_m\lbrack n\rbrack=b_{m-1}\lbrack n-1\rbrack-k_m\thinspace f_{m-1}\lbrack n\rbrack
\end{gathered}
$$

$k_m$ 이 Levinson–Durbin 알고리즘의 반사계수이면 $f_m$, $b_m$ 은 위의 예측오차와 같다. 각 $m$ 의 계산을 한 **단(stage)** 이라 한다.

```javascript
// k: 반사계수 k[1..p], x: 입력 수열. 반환: 마지막 단의 전방 오차 f_p
function latticeAnalysis(k, x) {
  const p = k.length - 1;
  const bPrev = new Array(p + 1).fill(0);  // b_m[n-1], m = 0..p
  const out = [];
  for (const v of x) {
    let f = v;                // f_0[n]
    const bNew = [v];         // b_0[n]
    for (let m = 1; m <= p; m++) {
      const fm = f - k[m] * bPrev[m - 1];
      const bm = bPrev[m - 1] - k[m] * f;
      f = fm;
      bNew.push(bm);
    }
    for (let m = 0; m <= p; m++) bPrev[m] = bNew[m];
    out.push(f);
  }
  return out;
}
```

# 성질

## 예측오차와 일치함

$f_{m-1}\lbrack n\rbrack-k_mb_{m-1}\lbrack n-1\rbrack$ 을 전개한다. 후방 오차는 다음 식으로 적힌다.

$$
b_{m-1}\lbrack n-1\rbrack=x\lbrack n-m\rbrack-\sum a_{m-1,m-j}\thinspace x\lbrack n-j\rbrack
$$

합은 $j=1$ 부터 $m-1$ 까지 걸친다. 그러므로 $1\le j\le m-1$ 일 때 $x\lbrack n-j\rbrack$ 의 가중치는 $a_{m-1,j}-k_ma_{m-1,m-j}$, $x\lbrack n-m\rbrack$ 의 가중치는 $k_m$ 이다. 이것이 Levinson–Durbin 알고리즘의 갱신식 $a_{m,j}$ 이므로 결과는 $f_m\lbrack n\rbrack$ 이다. 후방 오차도 같은 계산이다.

## 후방 오차의 직교성

$x$ 가 광의 정상 과정이면 같은 시각의 후방 오차 $b_0\lbrack n\rbrack,\dots,b_p\lbrack n\rbrack$ 은 서로 무상관이다[^1]. $b_m\lbrack n\rbrack$ 은 $x\lbrack n-m\rbrack$ 에서 $x\lbrack n-m+1\rbrack,\dots,x\lbrack n\rbrack$ 의 선형결합으로 맞힐 수 있는 부분을 뺀 나머지이므로, $l\lt m$ 인 $b_l\lbrack n\rbrack$ (그 $m$ 개 값의 선형결합)과 무상관이다. 그래서 $x\lbrack n\rbrack,\dots,x\lbrack n-p\rbrack$ 을 $b_0\lbrack n\rbrack,\dots,b_p\lbrack n\rbrack$ 로 바꾸는 것은 [내적 공간](inner-product-spaces.md)의 Gram–Schmidt 과정(Gram–Schmidt process)을 시간 순서대로 한 것이다.

## 반사계수와 편상관

두 오차의 제곱 평균은 다음 등식처럼 같다.

$$
\mathbb E\lbrack f_{m-1}\lbrack n\rbrack^2\rbrack=\mathbb E\lbrack b_{m-1}\lbrack n-1\rbrack^2\rbrack=E_{m-1}
$$

또한 반사계수는 다음 값이다[^1].

$$
k_m=\frac{\mathbb E\lbrack f_{m-1}\lbrack n\rbrack\thinspace b_{m-1}\lbrack n-1\rbrack\rbrack}{E_{m-1}}
$$

$k_m$ 은 $x\lbrack n-1\rbrack,\dots,x\lbrack n-m+1\rbrack$ 의 영향을 뺀 뒤의 $x\lbrack n\rbrack$ 과 $x\lbrack n-m\rbrack$ 의 상관계수이므로 **편상관계수(partial correlation coefficient, PARCOR coefficient)** 라고도 한다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)에서 $\lvert k_m\rvert\le 1$ 이다.

## 단의 독립성

차수를 $p$ 에서 $p+1$ 로 올리면 단 하나를 덧붙이고, 앞의 단 $p$ 개의 $k_1,\dots,k_p$ 는 바뀌지 않는다. 가중치 $a_{p,j}$ 를 쓰는 [FIR 필터](fir-filters.md)(finite impulse response)는 같은 일에 가중치 $p$ 개를 모두 새로 계산한다. 한 단은 표본 하나에 곱셈 두 번이다.

## 전극점 격자와 안정성

두 식을 $f_{m-1}$ 에 대해 풀면 $f_{m-1}\lbrack n\rbrack=f_m\lbrack n\rbrack+k_mb_{m-1}\lbrack n-1\rbrack$ 이다. $f_p$ 를 입력으로 넣어 $m=p,\dots,1$ 의 순서로 내려오면 $f_0=x$ 가 나오고, 이 구조의 전달함수는 $1/A(z)$ 다. 여기서 $A(z)$ 는 $1$ 에서 $a_{p,j}z^{-j}$ 들의 합을 뺀 다항식이다. 이 [IIR 필터](iir-filters.md)(infinite impulse response)는 모든 $m$ 에서 $\lvert k_m\rvert\lt 1$ 일 때만 안정이다[^1]. 반사계수를 보면 안정성을 다항식의 근을 구하지 않고 판정한다.

# 활용

- 음성 합성. 선형 예측 부호화(linear predictive coding, LPC)의 받는 쪽은 받은 반사계수로 전극점 격자를 돌려 예측오차에서 음성을 다시 만든다. 반사계수가 $(-1,1)$ 안에 있도록 양자화하면 합성 필터가 안정이다.
- Burg 방법(Burg's method). 자기상관을 추정하지 않고, 단마다 전방 오차와 후방 오차의 제곱합을 가장 작게 하는 $k_m$ 을 자료에서 바로 구한다. 결과는 늘 $\lvert k_m\rvert\le 1$ 을 만족한다.
- 적응 격자 필터. [LMS 알고리즘](lms-algorithm.md)(least mean squares)처럼 표본마다 계수를 고치되 가중치 대신 반사계수를 단마다 따로 고친다. 후방 오차가 서로 무상관이므로 단끼리 갱신이 간섭하지 않는다.

[^1]: S. Haykin, *Adaptive Filter Theory*, 5th ed., Pearson (2014), 3장.

# 연관 문서

## 선수지식

- [Levinson–Durbin 알고리즘](levinson-durbin-algorithm.md)

## 더 알아보기

아직 연결한 문서가 없다.

#signal_processing #linear_algebra #statistics
